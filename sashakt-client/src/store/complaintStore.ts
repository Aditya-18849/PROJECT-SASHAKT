import { create } from 'zustand';

export interface Complaint {
  id: string;
  description: string;
  status: 'REGISTERED' | 'TRIAGED' | 'IN_PROGRESS' | 'RESOLVED';
  department: string;
  date: string;
  location: string;
}

interface ComplaintStore {
  complaints: Complaint[];
  addComplaint: (complaint: Omit<Complaint, 'id' | 'date'>) => Promise<void>;
}

export const useComplaintStore = create<ComplaintStore>((set) => ({
  complaints: [],
  addComplaint: async (complaint) => {
    try {
      // Send data to your new Express backend
      const response = await fetch('http://localhost:8000/api/v1/grievance/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(complaint)
      });

      const result = await response.json();

      if (result.success) {
        // Update the frontend state with the backend's verified response
        set((state) => ({
          complaints: [result.data, ...state.complaints]
        }));
      }
    } catch (error) {
      console.error("Failed to transmit report to server:", error);
    }
  }
}));