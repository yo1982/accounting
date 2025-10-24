import React from 'react';
import SalesChart from './SalesChart';
import RecentInvoices from './RecentInvoices';
import { mockSalesData, mockInvoices } from '../services/mockData';

const Sales: React.FC = () => {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">المبيعات</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">عرض وإدارة بيانات المبيعات الخاصة بك.</p>
      </header>
      <div className="grid grid-cols-1">
        <SalesChart data={mockSalesData} />
      </div>
      <div className="grid grid-cols-1">
        <RecentInvoices invoices={mockInvoices} />
      </div>
    </div>
  );
};

export default Sales;