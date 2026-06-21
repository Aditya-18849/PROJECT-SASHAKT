export interface MockOfficer {
  id: string;
  name: string;
  department: string;
  departmentCode: string;
  role: string;
  avatar: string;
  stats: {
    resolved: number;
    pending: number;
    avgTime: string;
    slaCompliance: number;
  };
  assignedTaskIds: string[];
}

export const mockOfficer: MockOfficer = {
  id: 'OFF-001',
  name: 'Rajesh Kumar',
  department: 'Delhi Jal Board',
  departmentCode: 'DJB',
  role: 'Senior Field Engineer',
  avatar: 'RK',
  stats: {
    resolved: 187,
    pending: 5,
    avgTime: '3.8 hrs',
    slaCompliance: 96.2,
  },
  assignedTaskIds: ['TK-1001', 'TK-1006', 'TK-1010'],
};

export const allOfficers: MockOfficer[] = [
  mockOfficer,
  {
    id: 'OFF-002',
    name: 'Priya Sharma',
    department: 'Municipal Corporation of Delhi',
    departmentCode: 'MCD',
    role: 'Sanitation Supervisor',
    avatar: 'PS',
    stats: {
      resolved: 243,
      pending: 8,
      avgTime: '5.1 hrs',
      slaCompliance: 91.4,
    },
    assignedTaskIds: ['TK-1003', 'TK-1007', 'TK-1012'],
  },
  {
    id: 'OFF-003',
    name: 'Amit Verma',
    department: 'Public Works Department',
    departmentCode: 'PWD',
    role: 'Road Maintenance Officer',
    avatar: 'AV',
    stats: {
      resolved: 156,
      pending: 4,
      avgTime: '6.3 hrs',
      slaCompliance: 88.7,
    },
    assignedTaskIds: ['TK-1002', 'TK-1009'],
  },
  {
    id: 'OFF-004',
    name: 'Sunita Devi',
    department: 'BSES Yamuna Power Ltd',
    departmentCode: 'BSES',
    role: 'Electrical Zone Manager',
    avatar: 'SD',
    stats: {
      resolved: 312,
      pending: 6,
      avgTime: '2.9 hrs',
      slaCompliance: 97.1,
    },
    assignedTaskIds: ['TK-1004', 'TK-1008'],
  },
];
