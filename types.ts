
export enum HealthTask {
  SYMPTOM_CHECKER = 'SYMPTOM_CHECKER',
  IMAGE_ANALYSIS = 'IMAGE_ANALYSIS',
  VITAL_TRENDS = 'VITAL_TRENDS',
  LIVE_CONSULT = 'LIVE_CONSULT'
}

export interface SymptomAnalysis {
  potentialConditions: string[];
  severity: 'Low' | 'Moderate' | 'High' | 'Emergency';
  recommendations: string[];
  disclaimer: string;
}

export interface VitalData {
  timestamp: string;
  heartRate: number;
  bloodPressure: string;
  oxygen: number;
}
