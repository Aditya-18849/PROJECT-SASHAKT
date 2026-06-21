import express from 'express';
import cors from 'cors';
import { pool } from '../config/database'; // Your PostgreSQL connection

import { authorizeRoles } from './middleware/auth.middleware';
import { startEscalationCron } from './services/escalation.service'; 

import grievanceRoutes from './routes/grievance.routes'; 
import authRoutes from './routes/auth.routes'; // <-- The unified auth router

const app = express();
// Changed to 8000 so it doesn't conflict with the Next.js frontend on 3000
const PORT = process.env.PORT || 8000;

// Configured CORS to explicitly trust your frontend
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// --- PUBLIC ROUTES (MOUNTED) ---
// This mounts the grievance router. 
// Any request to /api/v1/grievance/... will be handled by the grievanceRoutes file
app.use('/api/v1/grievance', grievanceRoutes);

// --- AUTHENTICATION ROUTE (UNIFIED LOGIN) ---
// All users (Citizens, Officers, CMO) log in through this route
// Maps to: POST /api/v1/auth/login
app.use('/api/v1/auth', authRoutes);

// --- PROTECTED ROUTES ---
// Only authenticated administration staff (L1 or L2) can execute spatial searches
app.get(
    '/api/v1/grievances/nearby', 
    authorizeRoles(['L1_OFFICER', 'L2_OFFICER']) as any, 
   
);

// Existing health check endpoint
app.get('/api/v1/health', async (req, res) => {
    try {
        const dbResult = await pool.query('SELECT NOW()');
        res.status(200).json({ 
            status: 'Operational', 
            db_time: dbResult.rows[0].now 
        });
    } catch (error) {
        res.status(500).json({ status: 'Database Connection Failed', error });
    }
});

// --- AUTOMATIC SCHEMA INITIALIZATION ---
const initDatabaseSchema = async () => {
    // 1. Your existing grievances table
    const createGrievancesTable = `
      CREATE TABLE IF NOT EXISTS grievances (
          id VARCHAR(20) PRIMARY KEY,
          description TEXT NOT NULL,
          location VARCHAR(255) NOT NULL,
          department VARCHAR(50) DEFAULT 'PENDING_AI',
          status VARCHAR(50) DEFAULT 'REGISTERED',
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // 2. Your NEW users table
    const createUsersTable = `
      CREATE TABLE IF NOT EXISTS users (
          id SERIAL PRIMARY KEY,
          email VARCHAR(255) UNIQUE NOT NULL,
          password_hash VARCHAR(255) NOT NULL,
          role VARCHAR(50) NOT NULL DEFAULT 'CITIZEN',
          department VARCHAR(100) DEFAULT 'PUBLIC',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // 3. Insert the baseline users (ON CONFLICT prevents crashing if they already exist)
    const seedUsers = `
      INSERT INTO users (email, password_hash, role, department) 
      VALUES 
        ('cmo@delhi.gov.in', 'secure_cmo_pass_123', 'CMO', 'EXECUTIVE'),
        ('officer.rajesh@delhi.gov.in', 'officer_pass', 'L1_OFFICER', 'Water Supply'),
        ('patraaditya714@gmail.com', '12345', 'CITIZEN', 'PUBLIC')
      ON CONFLICT (email) DO NOTHING;
    `;

    // 4. Seed realistic grievances so dashboards have data on first boot
    const seedGrievances = `
      INSERT INTO grievances (id, description, location, department, status, created_at)
      VALUES
        ('GRV-1001', 'Main water pipeline burst near Sector 7 market. Severe waterlogging on the main road affecting commuters.', 'Dwarka Sector 7', 'Delhi Jal Board', 'ESCALATED_L2', NOW() - INTERVAL '5 days'),
        ('GRV-1002', 'No water supply for the last 3 days in Block C. Municipal tankers have not arrived despite repeated complaints.', 'Vasant Kunj', 'Delhi Jal Board', 'ESCALATED_L2', NOW() - INTERVAL '4 days'),
        ('GRV-1003', 'Contaminated muddy water coming from household taps since yesterday evening. Residents falling ill.', 'Lajpat Nagar', 'Delhi Jal Board', 'TRIAGED', NOW() - INTERVAL '1 day'),
        ('GRV-1004', 'Overflowing garbage dump near the main chowk. Stray animals spreading waste across the road.', 'Rohini', 'MCD', 'IN_PROGRESS', NOW() - INTERVAL '2 days'),
        ('GRV-1005', 'Massive pothole on the main arterial road causing accidents. Two vehicles damaged this week.', 'Connaught Place', 'PWD', 'TRIAGED', NOW() - INTERVAL '3 days'),
        ('GRV-1006', 'Street lights not functioning for over a week in the residential colony. Safety concerns at night.', 'Karol Bagh', 'BSES Power', 'REGISTERED', NOW() - INTERVAL '6 hours'),
        ('GRV-1007', 'Open drain overflowing onto the main market road. Shopkeepers unable to operate businesses.', 'Chandni Chowk', 'MCD', 'ESCALATED_L2', NOW() - INTERVAL '6 days'),
        ('GRV-1008', 'Illegal construction debris dumped on public footpath blocking pedestrian access.', 'Saket', 'MCD', 'TRIAGED', NOW() - INTERVAL '2 days'),
        ('GRV-1009', 'Transformer explosion in residential area. Entire block without electricity for 18 hours.', 'Janakpuri', 'BSES Power', 'IN_PROGRESS', NOW() - INTERVAL '18 hours'),
        ('GRV-1010', 'Sewer line collapse creating a large sinkhole on the connecting road. Vehicles at risk.', 'Pitampura', 'PWD', 'ESCALATED_L2', NOW() - INTERVAL '4 days'),
        ('GRV-1011', 'Water tanker mafia charging Rs 500 per tanker in water-scarce area. Need municipal supply restored.', 'Mayur Vihar', 'Delhi Jal Board', 'REGISTERED', NOW() - INTERVAL '12 hours'),
        ('GRV-1012', 'Road cave-in after heavy rainfall near the metro station. Commuters forced to take long detours.', 'Nehru Place', 'PWD', 'IN_PROGRESS', NOW() - INTERVAL '1 day'),
        ('GRV-1013', 'Garbage not collected for 10 days in the entire ward. Dengue outbreak feared.', 'Rajouri Garden', 'MCD', 'TRIAGED', NOW() - INTERVAL '3 days'),
        ('GRV-1014', 'Broken water meter leaking continuously. Hundreds of litres wasted daily on the street.', 'Defence Colony', 'Delhi Jal Board', 'RESOLVED', NOW() - INTERVAL '7 days'),
        ('GRV-1015', 'Frequent power cuts lasting 4-6 hours daily. Inverters unable to cope. Elderly residents affected.', 'Model Town', 'BSES Power', 'REGISTERED', NOW() - INTERVAL '2 hours')
      ON CONFLICT (id) DO NOTHING;
    `;

    try {
        await pool.query(createGrievancesTable);
        await pool.query(createUsersTable);
        await pool.query(seedUsers);
        await pool.query(seedGrievances);
        console.log('✅ Database Schema verified: Tables, users, and seed grievances are ready.');
    } catch (error) {
        console.error('❌ Failed to initialize database schema:', error);
    }
};

// Launch server and background workers
app.listen(PORT, async () => {
    console.log(`🚀 Project Sashakt API Gateway running on port ${PORT}`);
    
    // Automatically run your database setup on boot
    await initDatabaseSchema();
    
    // Boot up the background SLA engine
    await startEscalationCron(); 
});