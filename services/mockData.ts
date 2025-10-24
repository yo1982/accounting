
import { Product, Invoice, SalesData } from '../types';

export const mockProducts: Product[] = [
  { id: 'P001', name: 'لابتوب ديل XPS 15', stock: 25, price: 6500, lowStockThreshold: 10 },
  { id: 'P002', name: 'شاشة سامسونج 27 بوصة', stock: 8, price: 1200, lowStockThreshold: 10 },
  { id: 'P003', name: 'لوحة مفاتيح ميكانيكية', stock: 50, price: 450, lowStockThreshold: 20 },
  { id: 'P004', name: 'فأرة لاسلكية لوجيتيك', stock: 15, price: 250, lowStockThreshold: 15 },
  { id: 'P005', name: 'سماعات رأس سوني', stock: 3, price: 800, lowStockThreshold: 5 },
];

export const mockInvoices: Invoice[] = [
  { id: 'INV-0123', customerName: 'أحمد محمود', date: '2024-07-20', amount: 6500, status: 'مدفوعة' },
  { id: 'INV-0124', customerName: 'فاطمة علي', date: '2024-07-19', amount: 1650, status: 'مدفوعة' },
  { id: 'INV-0125', customerName: 'شركة النور للتجارة', date: '2024-07-18', amount: 4500, status: 'غير مدفوعة' },
  { id: 'INV-0126', customerName: 'خالد سعيد', date: '2024-07-17', amount: 800, status: 'مرتجعة' },
  { id: 'INV-0127', customerName: 'سارة إبراهيم', date: '2024-07-16', amount: 250, status: 'مدفوعة' },
];

export const mockSalesData: SalesData[] = [
    { month: 'يناير', sales: 120, revenue: 45000, expenses: 20000 },
    { month: 'فبراير', sales: 150, revenue: 55000, expenses: 22000 },
    { month: 'مارس', sales: 180, revenue: 65000, expenses: 25000 },
    { month: 'أبريل', sales: 160, revenue: 60000, expenses: 23000 },
    { month: 'مايو', sales: 200, revenue: 75000, expenses: 28000 },
    { month: 'يونيو', sales: 220, revenue: 85000, expenses: 30000 },
];

export const mockStats = {
    totalRevenue: mockSalesData.reduce((acc, item) => acc + item.revenue, 0),
    totalSales: mockSalesData.reduce((acc, item) => acc + item.sales, 0),
    totalExpenses: mockSalesData.reduce((acc, item) => acc + item.expenses, 0),
};
