import React from 'react';
import { DashboardIcon, SalesIcon, ProductIcon, ReportsIcon, SettingsIcon } from './icons';
import { Page } from '../App';

interface NavLinkProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const NavLink: React.FC<NavLinkProps> = ({ icon, label, isActive, onClick }) => (
  <button onClick={onClick} className={`flex items-center p-3 my-1 w-full text-right rounded-lg transition-colors ${isActive ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}>
    {icon}
    <span className="mr-4">{label}</span>
  </button>
);

interface SidebarProps {
    activePage: Page;
    setActivePage: (page: Page) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage }) => {
  return (
    <aside className="w-64 bg-gray-800 dark:bg-gray-900 text-white h-screen sticky top-0 flex flex-col">
      <div className="flex items-center justify-center p-6 border-b border-gray-700">
        <div className="bg-white h-12 w-32 rounded-md flex items-center justify-center text-gray-800 font-bold text-lg">
            شعارنا هنا
        </div>
      </div>
      <nav className="flex-1 px-4 py-4">
        <NavLink icon={<DashboardIcon className="w-6 h-6" />} label="لوحة التحكم" isActive={activePage === 'Dashboard'} onClick={() => setActivePage('Dashboard')} />
        <NavLink icon={<SalesIcon className="w-6 h-6" />} label="المبيعات" isActive={activePage === 'Sales'} onClick={() => setActivePage('Sales')} />
        <NavLink icon={<ProductIcon className="w-6 h-6" />} label="المنتجات" isActive={activePage === 'Products'} onClick={() => setActivePage('Products')} />
        <NavLink icon={<ReportsIcon className="w-6 h-6" />} label="التقارير" isActive={activePage === 'Reports'} onClick={() => setActivePage('Reports')} />
        <NavLink icon={<SettingsIcon className="w-6 h-6" />} label="الإعدادات" isActive={activePage === 'Settings'} onClick={() => setActivePage('Settings')} />
      </nav>
      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center">
            <img src="https://picsum.photos/40/40" alt="User" className="w-10 h-10 rounded-full" />
            <div className="mr-3">
                <p className="font-semibold">عبدالله</p>
                <p className="text-sm text-gray-400">مدير</p>
            </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;