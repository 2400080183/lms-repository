import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { BookOpen, FileText, TrendingUp, Video } from 'lucide-react';

const InstructorDashboard = () => {
    return (
        <div className="flex flex-col lg:flex-row gap-8">
            {/* Inner Dashboard Navigation Sidebar */}
            <div className="w-full lg:w-64 flex-shrink-0">
                <div className="bg-white rounded-2xl border border-gray-200 p-4 sticky top-28 shadow-sm">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-4 mb-4">Instructor Menu</h3>
                    <nav className="space-y-2">
                        <NavLink
                            to="/instructor/courses"
                            className={({ isActive }) =>
                                `w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all border-none font-semibold no-underline ${isActive
                                    ? 'bg-primary text-white shadow-md'
                                    : 'bg-transparent text-gray-600 hover:bg-gray-50 hover:text-primary'
                                }`
                            }
                        >
                            <BookOpen size={20} />
                            Course Management
                        </NavLink>
                        <NavLink
                            to="/instructor/assignments"
                            className={({ isActive }) =>
                                `w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all border-none font-semibold no-underline ${isActive
                                    ? 'bg-primary text-white shadow-md'
                                    : 'bg-transparent text-gray-600 hover:bg-gray-50 hover:text-primary'
                                }`
                            }
                        >
                            <FileText size={20} />
                            Assignments & Eval
                        </NavLink>
                        <NavLink
                            to="/instructor/progress"
                            className={({ isActive }) =>
                                `w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all border-none font-semibold no-underline ${isActive
                                    ? 'bg-primary text-white shadow-md'
                                    : 'bg-transparent text-gray-600 hover:bg-gray-50 hover:text-primary'
                                }`
                            }
                        >
                            <TrendingUp size={20} />
                            Progress Tracking
                        </NavLink>
                        <NavLink
                            to="/instructor/content"
                            className={({ isActive }) =>
                                `w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all border-none font-semibold no-underline ${isActive
                                    ? 'bg-primary text-white shadow-md'
                                    : 'bg-transparent text-gray-600 hover:bg-gray-50 hover:text-primary'
                                }`
                            }
                        >
                            <Video size={20} />
                            Content Publishing
                        </NavLink>
                    </nav>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 bg-white rounded-2xl border border-gray-200 shadow-sm p-6 lg:p-8 min-h-[calc(100vh-12rem)]">
                <Outlet />
            </div>
        </div>
    );
};

export default InstructorDashboard;
