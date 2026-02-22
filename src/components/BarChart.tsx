import React from 'react';
import {
  BarChart as RechartsBar,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { format, parseISO } from 'date-fns';

interface BarChartProps {
  data: any[];
  dataKey: string;
  color: string;
  title: string;
}

const BarChart: React.FC<BarChartProps> = ({ data, dataKey, color, title }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
      <h3 className="text-lg font-semibold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        {title}
      </h3>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBar data={data} margin={{ top: 20, right: 30, left: 20, bottom: 25 }}>
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={1} />
                <stop offset="100%" stopColor={color} stopOpacity={0.6} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="date"
              tickFormatter={(date) => format(parseISO(date), 'MMM dd')}
              angle={-45}
              textAnchor="end"
              height={60}
              tick={{ fill: '#666', fontSize: 12 }}
            />
            <YAxis
              tick={{ fill: '#666', fontSize: 12 }}
              label={{
                value: dataKey.charAt(0).toUpperCase() + dataKey.slice(1),
                angle: -90,
                position: 'insideLeft',
                style: { fill: '#666' }
              }}
            />
            <Tooltip
              formatter={(value: number) => [value.toLocaleString(), dataKey.charAt(0).toUpperCase() + dataKey.slice(1)]}
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                borderRadius: '8px',
                border: 'none',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
              }}
              labelFormatter={(date) => format(parseISO(date as string), 'MMM dd, yyyy')}
            />
            <Legend />
            <Bar
              dataKey={dataKey}
              fill="url(#barGradient)"
              radius={[4, 4, 0, 0]}
              maxBarSize={50}
              animationDuration={1500}
              animationBegin={200}
            />
          </RechartsBar>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BarChart;