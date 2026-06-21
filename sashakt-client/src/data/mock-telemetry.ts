export interface TelemetryStat {
  label: string;
  value: number;
  unit: string;
  delta: number;
  trend: number[];
  icon: string;
}

export interface DepartmentPerformance {
  name: string;
  code: string;
  slaCompliance: number;
  resolutionRate: number;
  activeGrievances: number;
  avgResolutionHours: number;
  status: 'healthy' | 'warning' | 'critical';
}

export interface HeatmapPoint {
  id: string;
  district: string;
  x: number;
  y: number;
  count: number;
  category: string;
}

export interface PredictiveRisk {
  department: string;
  departmentCode: string;
  riskLevel: 'low' | 'medium' | 'high';
  trendDirection: 'up' | 'down' | 'stable';
  backlogCount: number;
  projectedBreachCount: number;
  confidence: number;
}

export const telemetryStats: TelemetryStat[] = [
  {
    label: 'Total Active',
    value: 2847,
    unit: '',
    delta: 12.3,
    trend: [2100, 2340, 2510, 2430, 2680, 2790, 2847],
    icon: 'Activity',
  },
  {
    label: 'Resolved Today',
    value: 342,
    unit: '',
    delta: -5.1,
    trend: [310, 385, 360, 402, 375, 361, 342],
    icon: 'CheckCircle',
  },
  {
    label: 'Avg Resolution',
    value: 4.2,
    unit: 'hrs',
    delta: -18.7,
    trend: [6.8, 6.1, 5.5, 5.2, 4.9, 4.5, 4.2],
    icon: 'Clock',
  },
  {
    label: 'SLA Compliance',
    value: 94.7,
    unit: '%',
    delta: 2.1,
    trend: [88.2, 89.5, 90.1, 91.8, 93.0, 93.9, 94.7],
    icon: 'Shield',
  },
];

export const departmentPerformance: DepartmentPerformance[] = [
  {
    name: 'Delhi Jal Board',
    code: 'DJB',
    slaCompliance: 89.3,
    resolutionRate: 82.1,
    activeGrievances: 634,
    avgResolutionHours: 5.8,
    status: 'warning',
  },
  {
    name: 'Municipal Corporation of Delhi',
    code: 'MCD',
    slaCompliance: 93.7,
    resolutionRate: 88.4,
    activeGrievances: 891,
    avgResolutionHours: 4.3,
    status: 'healthy',
  },
  {
    name: 'Public Works Department',
    code: 'PWD',
    slaCompliance: 78.2,
    resolutionRate: 71.6,
    activeGrievances: 412,
    avgResolutionHours: 8.1,
    status: 'critical',
  },
  {
    name: 'BSES Power',
    code: 'BSES',
    slaCompliance: 96.8,
    resolutionRate: 94.2,
    activeGrievances: 523,
    avgResolutionHours: 2.9,
    status: 'healthy',
  },
  {
    name: 'Delhi Transport Corporation',
    code: 'DTC',
    slaCompliance: 85.4,
    resolutionRate: 76.8,
    activeGrievances: 387,
    avgResolutionHours: 6.7,
    status: 'warning',
  },
];

export const heatmapPoints: HeatmapPoint[] = [
  { id: 'HP-01', district: 'North Delhi', x: 48, y: 18, count: 142, category: 'Water Supply' },
  { id: 'HP-02', district: 'North West Delhi', x: 32, y: 22, count: 98, category: 'Sewage' },
  { id: 'HP-03', district: 'North East Delhi', x: 62, y: 20, count: 187, category: 'Road Maintenance' },
  { id: 'HP-04', district: 'Central Delhi', x: 48, y: 38, count: 203, category: 'Sewage' },
  { id: 'HP-05', district: 'New Delhi', x: 45, y: 45, count: 156, category: 'Road Maintenance' },
  { id: 'HP-06', district: 'East Delhi', x: 68, y: 42, count: 178, category: 'Water Supply' },
  { id: 'HP-07', district: 'Shahdara', x: 72, y: 30, count: 134, category: 'Electricity' },
  { id: 'HP-08', district: 'South Delhi', x: 50, y: 62, count: 245, category: 'Road Maintenance' },
  { id: 'HP-09', district: 'South West Delhi', x: 30, y: 65, count: 167, category: 'Water Supply' },
  { id: 'HP-10', district: 'South East Delhi', x: 60, y: 58, count: 189, category: 'Sewage' },
  { id: 'HP-11', district: 'West Delhi', x: 22, y: 42, count: 124, category: 'Electricity' },
  { id: 'HP-12', district: 'Dwarka', x: 14, y: 58, count: 93, category: 'Water Supply' },
  { id: 'HP-13', district: 'Rohini', x: 28, y: 15, count: 156, category: 'Water Supply' },
  { id: 'HP-14', district: 'Najafgarh', x: 12, y: 48, count: 78, category: 'Sewage' },
  { id: 'HP-15', district: 'Mehrauli', x: 40, y: 72, count: 112, category: 'Public Transport' },
  { id: 'HP-16', district: 'Saket', x: 44, y: 66, count: 198, category: 'Road Maintenance' },
  { id: 'HP-17', district: 'Pitampura', x: 36, y: 18, count: 87, category: 'Electricity' },
  { id: 'HP-18', district: 'Mayur Vihar', x: 74, y: 48, count: 143, category: 'Sewage' },
];

export const predictiveRisks: PredictiveRisk[] = [
  {
    department: 'Public Works Department',
    departmentCode: 'PWD',
    riskLevel: 'high',
    trendDirection: 'up',
    backlogCount: 127,
    projectedBreachCount: 43,
    confidence: 87.5,
  },
  {
    department: 'Delhi Jal Board',
    departmentCode: 'DJB',
    riskLevel: 'medium',
    trendDirection: 'stable',
    backlogCount: 84,
    projectedBreachCount: 18,
    confidence: 72.3,
  },
  {
    department: 'Delhi Transport Corporation',
    departmentCode: 'DTC',
    riskLevel: 'low',
    trendDirection: 'down',
    backlogCount: 31,
    projectedBreachCount: 5,
    confidence: 91.0,
  },
];
