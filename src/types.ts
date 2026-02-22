export interface FitnessData {
  id: number;
  timestamp: string;
  steps: number;
  heartRate: number;
  calories: number;
  distance: number;
  sleepHours: number;
  activeMinutes: number;
}

export interface DailySummary {
  date: string;
  totalSteps: number;
  avgHeartRate: number;
  totalCalories: number;
  totalDistance: number;
  sleepHours: number;
  activeMinutes: number;
}