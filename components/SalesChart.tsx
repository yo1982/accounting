
import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { SalesData } from '../types';

interface SalesChartProps {
  data: SalesData[];
}

const SalesChart: React.FC<SalesChartProps> = ({ data }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md h-96">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">أداء المبيعات والإيرادات</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
          <XAxis dataKey="month" tick={{ fill: 'currentColor', fontSize: 12 }} />
          <YAxis tick={{ fill: 'currentColor', fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(31, 41, 55, 0.8)',
              borderColor: '#4B5563',
              borderRadius: '0.5rem',
              color: '#F9FAFB',
            }}
            cursor={{ fill: 'rgba(75, 85, 99, 0.2)' }}
           />
          <Legend />
          <Bar dataKey="revenue" fill="#3b82f6" name="الإيرادات" radius={[4, 4, 0, 0]} />
          <Bar dataKey="sales" fill="#10b981" name="المبيعات (وحدة)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesChart;
