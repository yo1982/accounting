
import React from 'react';
import { Invoice } from '../types';

interface RecentInvoicesProps {
  invoices: Invoice[];
}

const getStatusBadge = (status: Invoice['status']) => {
  switch (status) {
    case 'مدفوعة':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
    case 'غير مدفوعة':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
    case 'مرتجعة':
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
  }
};

const RecentInvoices: React.FC<RecentInvoicesProps> = ({ invoices }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md h-full">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">أحدث الفواتير</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-right text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">رقم الفاتورة</th>
              <th scope="col" className="px-6 py-3">العميل</th>
              <th scope="col" className="px-6 py-3">المبلغ</th>
              <th scope="col" className="px-6 py-3">الحالة</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">{invoice.id}</td>
                <td className="px-6 py-4">{invoice.customerName}</td>
                <td className="px-6 py-4">ر.س {invoice.amount.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(invoice.status)}`}>
                    {invoice.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentInvoices;
