import React, { useState } from 'react';

const Settings: React.FC = () => {
    const [notifications, setNotifications] = useState(true);
    const [theme, setTheme] = useState('system');

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <header>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">الإعدادات</h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1">قم بإدارة إعدادات حسابك وتفضيلات التطبيق.</p>
            </header>

            {/* Profile Settings */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
                <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">الملف الشخصي</h2>
                <div className="space-y-4">
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-300">اسم المستخدم</label>
                        <input type="text" id="username" defaultValue="عبدالله" className="mt-1 block w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500"/>
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">البريد الإلكتروني</label>
                        <input type="email" id="email" defaultValue="abdullah@example.com" className="mt-1 block w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500"/>
                    </div>
                     <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                        حفظ التغييرات
                    </button>
                </div>
            </div>

            {/* Notification Settings */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
                <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">الإشعارات</h2>
                <div className="flex items-center justify-between">
                    <div>
                        <p className="font-medium text-gray-900 dark:text-white">تنبيهات انخفاض المخزون</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">تلقي إشعار عندما يصل مخزون المنتج إلى الحد الأدنى.</p>
                    </div>
                    <label htmlFor="notifications-toggle" className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" id="notifications-toggle" className="sr-only peer" checked={notifications} onChange={() => setNotifications(!notifications)} />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                    </label>
                </div>
            </div>
            
            {/* Appearance Settings */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
                <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">المظهر</h2>
                 <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">اختر كيف سيبدو التطبيق لك.</p>
                    <fieldset className="flex flex-col sm:flex-row gap-4">
                        <legend className="sr-only">Theme</legend>
                        <div>
                           <input type="radio" id="light" name="theme" value="light" className="sr-only" checked={theme === 'light'} onChange={(e) => setTheme(e.target.value)} />
                           <label htmlFor="light" className={`block w-full text-center p-4 rounded-lg border cursor-pointer ${theme === 'light' ? 'bg-blue-100 dark:bg-blue-800 border-blue-500' : 'bg-gray-100 dark:bg-gray-700'}`}>فاتح</label>
                        </div>
                        <div>
                           <input type="radio" id="dark" name="theme" value="dark" className="sr-only" checked={theme === 'dark'} onChange={(e) => setTheme(e.target.value)} />
                           <label htmlFor="dark" className={`block w-full text-center p-4 rounded-lg border cursor-pointer ${theme === 'dark' ? 'bg-blue-100 dark:bg-blue-800 border-blue-500' : 'bg-gray-100 dark:bg-gray-700'}`}>داكن</label>
                        </div>
                        <div>
                           <input type="radio" id="system" name="theme" value="system" className="sr-only" checked={theme === 'system'} onChange={(e) => setTheme(e.target.value)} />
                           <label htmlFor="system" className={`block w-full text-center p-4 rounded-lg border cursor-pointer ${theme === 'system' ? 'bg-blue-100 dark:bg-blue-800 border-blue-500' : 'bg-gray-100 dark:bg-gray-700'}`}>النظام</label>
                        </div>
                    </fieldset>
                </div>
            </div>

        </div>
    );
};

export default Settings;