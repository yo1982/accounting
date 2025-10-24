
export interface Product {
  id: string;
  name: string;
  stock: number;
  price: number;
  lowStockThreshold: number;
}

export interface Invoice {
  id: string;
  customerName: string;
  date: string;
  amount: number;
  status: 'مدفوعة' | 'غير مدفوعة' | 'مرتجعة';
}

export interface SalesData {
  month: string;
  sales: number;
  revenue: number;
  expenses: number;
}
