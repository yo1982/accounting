
import React from 'react';
import { Product } from '../types';
import { AlertIcon } from './icons';

interface LowStockAlertsProps {
  products: Product[];
}

const LowStockAlerts: React.FC<LowStockAlertsProps> = ({ products }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md h-full">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
        <AlertIcon className="w-6 h-6 ml-2 text-yellow-500" />
        تنبيهات انخفاض المخزون
      </h3>
      {products.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 text-center py-8">لا توجد تنبيهات حاليًا.</p>
      ) : (
        <ul className="space-y-3">
          {products.map((product) => (
            <li key={product.id} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div>
                <p className="font-semibold text-gray-800 dark:text-gray-200">{product.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  الحد الأدنى: {product.lowStockThreshold}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-red-500">{product.stock}</p>
                <p className="text-xs text-gray-500">متبقي</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LowStockAlerts;
