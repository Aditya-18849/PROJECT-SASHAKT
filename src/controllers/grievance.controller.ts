// src/controllers/grievance.controller.ts
import { Request, Response } from 'express';
import { pool } from '../../config/database';
import { sendWhatsAppAlert } from '../services/notify.service'; // Ensure this file exists

// 1. The Citizen Registration Function (With NLP Routing)
export const registerGrievance = async (req: Request, res: Response): Promise<void> => {
    try {
        const { citizen_phone, description, latitude, longitude } = req.body;

        // Call the local Python NLP service
        const nlpResponse = await fetch('http://127.0.0.1:8000/predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: description })
        });
        
        const nlpData = await nlpResponse.json();
        
        // Map the model's output to your database department logic
        let department_id = null;
        let status = 'REGISTERED';
        
        if (nlpData.confidence_score >= 0.75) {
             const deptMap: { [key: string]: number } = { 'DJB': 1, 'MCD': 2, 'PWD': 3 };
             department_id = deptMap[nlpData.department_code] || null;
             status = department_id ? 'TRIAGED' : 'REGISTERED';
        }

        // Save to database including the NLP results and PostGIS geometry
        const query = `
            INSERT INTO grievances (
                citizen_phone, 
                description, 
                department_id,
                confidence_score,
                status,
                location_geom
            ) 
            VALUES ($1, $2, $3, $4, $5, ST_SetSRID(ST_MakePoint($6, $7), 4326)) 
            RETURNING id, status, created_at;
        `;
        
        const values = [
            citizen_phone, 
            description, 
            department_id, 
            nlpData.confidence_score, 
            status, 
            longitude, 
            latitude
        ];
        
        const result = await pool.query(query, values);
        const newTicketId = result.rows[0].id;
        const currentStatus = result.rows[0].status;

        // Trigger the asynchronous WhatsApp alert
        if (typeof sendWhatsAppAlert === 'function') {
             sendWhatsAppAlert(citizen_phone, 'TICKET_REGISTERED', newTicketId, { status: currentStatus });
        }

        res.status(201).json({
            success: true,
            message: "Grievance registered successfully.",
            data: {
                ticket_id: newTicketId,
                assigned_department: nlpData.department_code,
                confidence: nlpData.confidence_score,
                status: currentStatus,
                registered_at: result.rows[0].created_at
            }
        });
    } catch (error) {
        console.error("Error registering grievance:", error);
        res.status(500).json({ success: false, error: "Internal Server Error" });
    }
};

// 2. The Officer Status Update Function
export const updateGrievanceStatus = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        // Validate that the status is allowed
        const allowedStatuses = ['REGISTERED', 'TRIAGED', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'ESCALATED_L2'];
        if (!allowedStatuses.includes(status)) {
            res.status(400).json({ success: false, message: "Invalid status provided." });
            return;
        }

        // Update the database
        const query = `
            UPDATE grievances 
            SET status = $1, updated_at = CURRENT_TIMESTAMP 
            WHERE id = $2 
            RETURNING id, status;
        `;
        
        const result = await pool.query(query, [status, id]);

        if (result.rowCount === 0) {
            res.status(404).json({ success: false, message: "Grievance not found." });
            return;
        }

        res.status(200).json({
            success: true,
            message: "Status updated successfully",
            data: result.rows[0]
        });
    } catch (error) {
        console.error("Error updating grievance status:", error);
        res.status(500).json({ success: false, error: "Internal Server Error" });
    }
};