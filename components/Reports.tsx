import React from 'react';
import SalesChart from './SalesChart';
import GeminiInsights from './GeminiInsights';
import { mockSalesData } from '../services/mockData';

const Reports: React.FC = () => {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">التقارير</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">اطلع على تقارير الأداء المالي والمبيعات.</p>
      </header>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">ملخص الأداء الشهري</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="px-6 py-3">الشهر</th>
                <th scope="col" className="px-6 py-3">المبيعات (وحدة)</th>
                <th scope="col" className="px-6 py-3">الإيرادات</th>
                <th scope="col" className="px-6 py-3">المصروفات</th>
                <th scope="col" className="px-6 py-3">صافي الربح</th>
              </tr>
            </thead>
            <tbody>
              {mockSalesData.map((data) => (
                <tr key={data.month} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                  <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">{data.month}</td>
                  <td className="px-6 py-4">{data.sales.toLocaleString()}</td>
                  <td className="px-6 py-4 text-green-600">ر.س {data.revenue.toLocaleString()}</td>
                  <td className="px-6 py-4 text-red-600">ر.س {data.expenses.toLocaleString()}</td>
                  <td className="px-6 py-4 font-bold">ر.س {(data.revenue - data.expenses).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        <div className="xl:col-span-3">
            <SalesChart data={mockSalesData} />
        </div>
        <div className="xl:col-span-2">
            <GeminiInsights />
        </div>
      </div>

    </div>
  );
};

export default Reports;