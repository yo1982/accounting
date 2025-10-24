
import React from 'react';
import StatCard from './StatCard';
import SalesChart from './SalesChart';
import RecentInvoices from './RecentInvoices';
import LowStockAlerts from './LowStockAlerts';
import GeminiInsights from './GeminiInsights';
import { RevenueIcon, ExpenseIcon, TotalSalesIcon } from './icons';
import { mockStats, mockSalesData, mockProducts, mockInvoices } from '../services/mockData';

const Dashboard: React.FC = () => {
  const lowStockProducts = mockProducts.filter(p => p.stock < p.lowStockThreshold);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">لوحة التحكم</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">نظرة عامة على أداء عملك</p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard 
          title="إجمالي الإيرادات" 
          value={`ر.س ${mockStats.totalRevenue.toLocaleString()}`}
          icon={<RevenueIcon className="w-8 h-8 text-green-500" />}
          change="+12.5%"
          changeType="increase"
        />
        <StatCard 
          title="إجمالي المصروفات" 
          value={`ر.س ${mockStats.totalExpenses.toLocaleString()}`}
          icon={<ExpenseIcon className="w-8 h-8 text-red-500" />}
          change="+8.2%"
          changeType="decrease"
        />
        <StatCard 
          title="إجمالي المبيعات" 
          value={mockStats.totalSales.toLocaleString()}
          icon={<TotalSalesIcon className="w-8 h-8 text-blue-500" />}
          change="+20.1%"
          changeType="increase"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
            <SalesChart data={mockSalesData} />
        </div>
        <div>
            <LowStockAlerts products={lowStockProducts} />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        <div className="xl:col-span-3">
            <RecentInvoices invoices={mockInvoices} />
        </div>
        <div className="xl:col-span-2">
            <GeminiInsights />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
