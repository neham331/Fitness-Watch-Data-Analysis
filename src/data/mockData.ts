import { FitnessData } from '../types';
import { format, parseISO } from 'date-fns';
import csvData from './fitness_data.csv?raw';

// Parse CSV data
const parseCsvData = (): FitnessData[] => {
  const lines = csvData.split('\n');
  const headers = lines[0].split(',');
  
  return lines.slice(1).map((line, index) => {
    const values = line.split(',');
    return {
      id: index + 1,
      timestamp: values[0],
      steps: parseInt(values[1]),
      heartRate: parseInt(values[2]),
      calories: parseInt(values[3]),
      distance: parseFloat(values[4]),
      sleepHours: parseFloat(values[5]),
      activeMinutes: parseInt(values[6])
    };
  });
};

export const mockFitnessData = parseCsvData();

export const filterDataByTimeOfDay = (data: FitnessData[], timeOfDay: string): FitnessData[] => {
  if (timeOfDay === 'all') return data;

  const timeRanges = {
    morning: { start: 6, end: 12 },
    afternoon: { start: 12, end: 18 },
    evening: { start: 18, end: 24 },
  };

  return data.filter(entry => {
    const hour = parseISO(entry.timestamp).getHours();
    const range = timeRanges[timeOfDay as keyof typeof timeRanges];
    return hour >= range.start && hour < range.end;
  });
};

export const aggregateDailyData = (data: FitnessData[]): any[] => {
  const dailyMap = new Map();

  data.forEach(entry => {
    const date = format(new Date(entry.timestamp), 'yyyy-MM-dd');
    
    if (!dailyMap.has(date)) {
      dailyMap.set(date, {
        date,
        totalSteps: 0,
        heartRateReadings: [],
        totalCalories: 0,
        totalDistance: 0,
        sleepHours: 0,
        activeMinutes: 0,
      });
    }

    const daily = dailyMap.get(date);
    daily.totalSteps += entry.steps;
    daily.heartRateReadings.push(entry.heartRate);
    daily.totalCalories += entry.calories;
    daily.totalDistance += entry.distance;
    daily.sleepHours += entry.sleepHours;
    daily.activeMinutes += entry.activeMinutes;
  });

  return Array.from(dailyMap.values()).map(daily => ({
    ...daily,
    avgHeartRate: Math.round(
      daily.heartRateReadings.reduce((a: number, b: number) => a + b, 0) / 
      daily.heartRateReadings.length
    ),
  }));
};

export const calculateActivityDistribution = (data: FitnessData[]) => {
  const total = data.reduce((sum, entry) => sum + entry.activeMinutes, 0);
  
  const distribution = [
    { name: 'Light', value: 0 },
    { name: 'Moderate', value: 0 },
    { name: 'Intense', value: 0 },
  ];

  data.forEach(entry => {
    if (entry.heartRate < 100) distribution[0].value += entry.activeMinutes;
    else if (entry.heartRate < 130) distribution[1].value += entry.activeMinutes;
    else distribution[2].value += entry.activeMinutes;
  });

  return distribution;
};