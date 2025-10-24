import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Sales from './components/Sales';
import Products from './components/Products';
import Settings from './components/Settings';
import Reports from './components/Reports';

export type Page = 'Dashboard' | 'Sales' | 'Products' | 'Reports' | 'Settings';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>('Dashboard');

  const renderContent = () => {
    switch (activePage) {
      case 'Dashboard':
        return <Dashboard />;
      case 'Sales':
        return <Sales />;
      case 'Products':
        return <Products />;
      case 'Reports':
        return <Reports />;
      case 'Settings':
        return <Settings />;
      // Add cases for other pages like Reports when they are created
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 min-h-screen flex">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;