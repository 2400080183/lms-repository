import Sidebar from './Sidebar';
import { User, Bell, Search, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const DashboardLayout = ({ children, userRole = 'student' }) => {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="flex min-h-screen bg-bg-dark">
            {/* Sidebar */}
            <Sidebar userRole={userRole} />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top Header for Dashboard */}
                <header className="h-20 border-b border-gray-200 flex items-center justify-between px-8 bg-glass-bg backdrop-blur-md sticky top-0 z-30 shadow-sm">
                    <div className="flex-1 max-w-md">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                            <input
                                type="text"
                                placeholder="Search courses, lessons, help..."
                                className="w-full bg-bg-secondary border border-gray-200 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary transition-colors text-gray-900 placeholder:text-gray-500"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-xl hover:bg-bg-secondary transition-colors text-gray-500 border-none bg-transparent cursor-pointer flex items-center justify-center"
                        >
                            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                        </button>
                        <button className="text-gray-500 hover:text-primary transition-colors relative bg-transparent border-none cursor-pointer">
                            <Bell size={20} />
                            <span className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
                            <div className="text-right hidden sm:block">
                                <div className="text-sm font-bold text-gray-900">John Doe</div>
                                <div className="text-xs text-gray-500 capitalize font-medium">{userRole}</div>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-md">
                                <User size={20} className="text-white" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dynamic Content */}
                <main className="flex-1 overflow-y-auto p-8">
                    <div className="max-w-[1600px] mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
