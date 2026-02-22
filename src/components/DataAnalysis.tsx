import React from 'react';
import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend, ComposedChart, Bar, BarChart as RechartsBar
} from 'recharts';
import { format } from 'date-fns';
import { FitnessData } from '../types';

interface DataAnalysisProps {
  data: FitnessData[];
  darkMode: boolean;
}

const DataAnalysis: React.FC<DataAnalysisProps> = ({ data, darkMode }) => {
  const calculateStats = (values: number[]) => {
    const sorted = [...values].sort((a, b) => a - b);
    return {
      min: Math.min(...values),
      max: Math.max(...values),
      mean: values.reduce((a, b) => a + b, 0) / values.length,
      median: sorted[Math.floor(sorted.length / 2)],
      q1: sorted[Math.floor(sorted.length / 4)],
      q3: sorted[Math.floor(3 * sorted.length / 4)]
    };
  };

  const heartRateStats = calculateStats(data.map(d => d.heartRate));
  const stepsStats = calculateStats(data.map(d => d.steps));
  const caloriesStats = calculateStats(data.map(d => d.calories));

  const correlationData = data.map(d => {
    const date = new Date(d.timestamp);
    return {
      timestamp: d.timestamp,
      heartRate: d.heartRate,
      steps: d.steps,
      calories: d.calories,
      date: format(date, 'MMM dd HH:mm')
    };
  });

  // Calculate histogram data for heart rate
  const calculateHistogramData = (values: number[], bins: number) => {
    const min = Math.min(...values);
    const max = Math.max(...values);
    const binWidth = (max - min) / bins;
    const histogramData = Array(bins).fill(0).map((_, i) => ({
      binStart: min + i * binWidth,
      binEnd: min + (i + 1) * binWidth,
      count: 0
    }));

    values.forEach(value => {
      const binIndex = Math.min(Math.floor((value - min) / binWidth), bins - 1);
      histogramData[binIndex].count++;
    });

    return histogramData.map(bin => ({
      range: `${Math.round(bin.binStart)}-${Math.round(bin.binEnd)}`,
      count: bin.count
    }));
  };

  const heartRateHistogram = calculateHistogramData(data.map(d => d.heartRate), 10);

  const chartBg = darkMode ? '#1f2937' : 'white';
  const textColor = darkMode ? '#e5e7eb' : '#374151';
  const gridColor = darkMode ? '#374151' : '#f0f0f0';

  return (
    <div className="space-y-8">
      <div className={`rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300 ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        <h3 className="text-lg font-semibold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Statistical Summary
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Heart Rate (bpm)', stats: heartRateStats, color: '#ef4444' },
            { title: 'Steps', stats: stepsStats, color: '#3b82f6' },
            { title: 'Calories', stats: caloriesStats, color: '#10b981' }
          ].map(({ title, stats, color }) => (
            <div key={title} className={`rounded-lg p-4 hover:shadow-md transition-shadow duration-300 ${
              darkMode ? 'bg-gray-700' : 'bg-gray-50'
            }`}>
              <h4 className="text-md font-medium mb-3" style={{ color }}>
                {title}
              </h4>
              <div className="space-y-2 text-sm">
                <p className="flex justify-between">
                  <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Min:</span>
                  <span className="font-medium" style={{ color: textColor }}>{stats.min.toLocaleString()}</span>
                </p>
                <p className="flex justify-between">
                  <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Max:</span>
                  <span className="font-medium" style={{ color: textColor }}>{stats.max.toLocaleString()}</span>
                </p>
                <p className="flex justify-between">
                  <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Mean:</span>
                  <span className="font-medium" style={{ color: textColor }}>{stats.mean.toFixed(1)}</span>
                </p>
                <p className="flex justify-between">
                  <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Median:</span>
                  <span className="font-medium" style={{ color: textColor }}>{stats.median.toLocaleString()}</span>
                </p>
                <p className="flex justify-between">
                  <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Q1:</span>
                  <span className="font-medium" style={{ color: textColor }}>{stats.q1.toLocaleString()}</span>
                </p>
                <p className="flex justify-between">
                  <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Q3:</span>
                  <span className="font-medium" style={{ color: textColor }}>{stats.q3.toLocaleString()}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300 ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        <h3 className="text-lg font-semibold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Heart Rate Distribution (Histogram)
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <RechartsBar data={heartRateHistogram} margin={{ top: 20, right: 30, left: 20, bottom: 25 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis
                dataKey="range"
                angle={-45}
                textAnchor="end"
                height={60}
                tick={{ fill: textColor, fontSize: 12 }}
                label={{ value: 'Heart Rate Range (bpm)', position: 'bottom', fill: textColor }}
              />
              <YAxis
                tick={{ fill: textColor, fontSize: 12 }}
                label={{ value: 'Frequency', angle: -90, position: 'left', fill: textColor }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: darkMode ? '#374151' : 'rgba(255, 255, 255, 0.95)',
                  borderRadius: '8px',
                  border: 'none',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                  color: darkMode ? '#e5e7eb' : '#374151'
                }}
              />
              <Bar
                dataKey="count"
                fill={darkMode ? '#60a5fa' : '#3b82f6'}
                radius={[4, 4, 0, 0]}
              />
            </RechartsBar>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={`rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300 ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        <h3 className="text-lg font-semibold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Heart Rate vs. Steps Correlation
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 25 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis
                type="number"
                dataKey="steps"
                name="Steps"
                label={{ value: 'Steps', position: 'bottom', fill: textColor }}
                tick={{ fill: textColor, fontSize: 12 }}
              />
              <YAxis
                type="number"
                dataKey="heartRate"
                name="Heart Rate"
                label={{ value: 'Heart Rate (bpm)', angle: -90, position: 'left', fill: textColor }}
                tick={{ fill: textColor, fontSize: 12 }}
              />
              <Tooltip
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{
                  backgroundColor: darkMode ? '#374151' : 'rgba(255, 255, 255, 0.95)',
                  borderRadius: '8px',
                  border: 'none',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                  color: darkMode ? '#e5e7eb' : '#374151'
                }}
                formatter={(value: number, name: string) => [value, name === 'heartRate' ? 'Heart Rate (bpm)' : 'Steps']}
              />
              <Scatter
                name="Data Points"
                data={correlationData}
                fill={darkMode ? '#60a5fa' : '#3b82f6'}
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={`rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300 ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        <h3 className="text-lg font-semibold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Activity Patterns Over Time
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={correlationData} margin={{ top: 20, right: 30, left: 20, bottom: 25 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis
                dataKey="date"
                angle={-45}
                textAnchor="end"
                height={60}
                tick={{ fill: textColor, fontSize: 12 }}
                interval={Math.floor(correlationData.length / 8)}
              />
              <YAxis
                yAxisId="left"
                label={{ value: 'Steps', angle: -90, position: 'left', fill: textColor }}
                tick={{ fill: textColor, fontSize: 12 }}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                label={{ value: 'Heart Rate (bpm)', angle: 90, position: 'right', fill: textColor }}
                tick={{ fill: textColor, fontSize: 12 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: darkMode ? '#374151' : 'rgba(255, 255, 255, 0.95)',
                  borderRadius: '8px',
                  border: 'none',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                  color: darkMode ? '#e5e7eb' : '#374151'
                }}
              />
              <Legend />
              <Bar
                yAxisId="left"
                dataKey="steps"
                fill={darkMode ? '#60a5fa' : '#3b82f6'}
                name="Steps"
                radius={[4, 4, 0, 0]}
                maxBarSize={50}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="heartRate"
                stroke={darkMode ? '#34d399' : '#10b981'}
                name="Heart Rate"
                strokeWidth={2}
                dot={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DataAnalysis;