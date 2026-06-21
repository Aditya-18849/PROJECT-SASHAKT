import { Queue, Worker } from 'bullmq';
import Redis from 'ioredis';
import { pool } from '../../config/database';

// 1. Establish the connection to your Dockerized Redis instance
const redisConnection = new Redis({
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379'),
    maxRetriesPerRequest: null
});

// 2. Define the Escalation Queue
export const escalationQueue = new Queue('sla-escalation', { connection: redisConnection as any });

// 3. Create the Background Worker Logic
const escalationWorker = new Worker('sla-escalation', async (job) => {
    console.log(`[Worker] 🔍 Running SLA Escalation Check at ${new Date().toLocaleTimeString()}`);

    try {
        // Find tickets in active states that are older than 72 hours (SLA breach)
        const query = `
            UPDATE grievances 
            SET status = 'ESCALATED_L2' 
            WHERE status IN ('REGISTERED', 'TRIAGED', 'ASSIGNED', 'IN_PROGRESS') 
            AND created_at < NOW() - INTERVAL '72 hours'
            RETURNING id, department, status; 
        `;
        
        const result = await pool.query(query);

        if (result.rowCount && result.rowCount > 0) {
            console.log(`[Worker] ⚠️ CRITICAL: Escalated ${result.rowCount} tickets to L2 HOD Queue!`);
            // Here is where you would trigger WhatsApp/SMS notifications to the HOD
        } else {
            console.log(`[Worker] ✅ SLA Check clear. No breaches detected.`);
        }

    } catch (error) {
        console.error('[Worker] SLA Check Database Error:', error);
    }
}, { connection: redisConnection as any });

// 4. Start the recurring Cron Job
export const startEscalationCron = async () => {
    // Clear out any old jobs from previous test runs
    const repeatableJobs = await escalationQueue.getRepeatableJobs();
    for (const job of repeatableJobs) {
        await escalationQueue.removeRepeatableByKey(job.key);
    }

    // Add a new job that runs automatically every 1 minute (for testing purposes)
    // In production, this would likely be set to '*/30 * * * *' (every 30 mins)
    await escalationQueue.add(
        'check-slas',
        {},
        {
            repeat: {
                pattern: '* * * * *' // Cron syntax for every 1 minute
            }
        }
    );
    console.log('⏱️ SLA Escalation Cron Engine Activated');
};