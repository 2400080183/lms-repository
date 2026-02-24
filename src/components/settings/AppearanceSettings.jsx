import React, { useState, useEffect } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';

const AppearanceSettings = () => {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem('themePreference') || 'light';
    });

    useEffect(() => {
        localStorage.setItem('themePreference', theme);
    }, [theme]);

    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden mt-8">
            <div className="p-6 border-b border-gray-100 bg-gray-50">
                <h2 className="text-xl font-bold text-gray-900">Appearance Settings</h2>
                <p className="text-sm text-gray-500 font-medium">Customize your visual interface experience.</p>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Light Mode */}
                <button
                    onClick={() => setTheme('light')}
                    className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all cursor-pointer bg-white ${theme === 'light' ? 'border-primary ring-4 ring-blue-50' : 'border-gray-200 hover:border-gray-300'
                        }`}
                >
                    <div className={`p-4 rounded-full mb-4 ${theme === 'light' ? 'bg-blue-50 text-primary' : 'bg-gray-100 text-gray-500'}`}>
                        <Sun size={32} />
                    </div>
                    <span className={`font-bold ${theme === 'light' ? 'text-primary' : 'text-gray-700'}`}>Light Mode</span>
                    <span className="text-xs text-gray-500 font-medium mt-1">Default College Theme</span>
                </button>

                {/* Dark Mode */}
                <button
                    onClick={() => setTheme('dark')}
                    className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all cursor-pointer bg-white ${theme === 'dark' ? 'border-primary ring-4 ring-blue-50' : 'border-gray-200 hover:border-gray-300'
                        }`}
                >
                    <div className={`p-4 rounded-full mb-4 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-500'}`}>
                        <Moon size={32} />
                    </div>
                    <span className={`font-bold ${theme === 'dark' ? 'text-gray-900' : 'text-gray-700'}`}>Dark Mode</span>
                    <span className="text-xs text-gray-500 font-medium mt-1">High Contrast</span>
                </button>

                {/* System Default */}
                <button
                    onClick={() => setTheme('system')}
                    className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all cursor-pointer bg-white ${theme === 'system' ? 'border-primary ring-4 ring-blue-50' : 'border-gray-200 hover:border-gray-300'
                        }`}
                >
                    <div className={`p-4 rounded-full mb-4 ${theme === 'system' ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-100 text-gray-500'}`}>
                        <Monitor size={32} />
                    </div>
                    <span className={`font-bold ${theme === 'system' ? 'text-indigo-600' : 'text-gray-700'}`}>Auto System</span>
                    <span className="text-xs text-gray-500 font-medium mt-1">Sync with OS</span>
                </button>
            </div>
        </div>
    );
};

export default AppearanceSettings;
