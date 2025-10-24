import React, { useState } from 'react';
import { mockProducts } from '../services/mockData';
import { Product } from '../types';
import AddProductModal from './AddProductModal';

const getStockStatus = (product: Product) => {
  if (product.stock < product.lowStockThreshold) {
    return (
      <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">
        مخزون منخفض
      </span>
    );
  }
  return (
    <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
      متوفر
    </span>
  );
};

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddProduct = (newProduct: Product) => {
    setProducts([newProduct, ...products]);
    setIsModalOpen(false);
  };

  return (
    <>
      {isModalOpen && (
        <AddProductModal 
          onClose={() => setIsModalOpen(false)}
          onAddProduct={handleAddProduct}
        />
      )}
      <div className="space-y-6">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">المنتجات</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">تصفح وأدر مخزون المنتجات.</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            إضافة منتج جديد
          </button>
        </header>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-right text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-6 py-3">اسم المنتج</th>
                  <th scope="col" className="px-6 py-3">الكمية المتوفرة</th>
                  <th scope="col" className="px-6 py-3">السعر</th>
                  <th scope="col" className="px-6 py-3">الحالة</th>
                  <th scope="col" className="px-6 py-3">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                    <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">{product.name}</td>
                    <td className="px-6 py-4">{product.stock}</td>
                    <td className="px-6 py-4">ر.س {product.price.toLocaleString()}</td>
                    <td className="px-6 py-4">{getStockStatus(product)}</td>
                    <td className="px-6 py-4">
                      <button className="font-medium text-blue-600 dark:text-blue-500 hover:underline">تعديل</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Products;