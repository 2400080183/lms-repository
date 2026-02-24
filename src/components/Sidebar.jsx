import React from 'react';
import {
    Home,
    BookOpen,
    LayoutDashboard,
    MessageSquare,
    Settings,
    LogOut,
    PlusCircle,
    Users,
    BarChart3,
    Search,
    ShieldCheck,
    Video,
    FileText,
    PieChart,
    UserPlus,
    BrainCircuit
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Sidebar = ({ userRole = 'student' }) => {
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    const menuItems = {
        general: [
            { path: '/', label: 'Home', icon: <Home size={20} /> },
            { path: '/courses', label: 'Explore', icon: <Search size={20} /> },
        ],
        student: [
            { path: '/student', label: 'Student Dashboard', icon: <LayoutDashboard size={20} /> },
            { path: '/my-courses', label: 'My Courses', icon: <BookOpen size={20} /> },
            { path: '/student/assignments', label: 'Assignments', icon: <FileText size={20} /> },
            { path: '/messages', label: 'Messages', icon: <MessageSquare size={20} /> },
        ],
        instructor: [
            { path: '/instructor', label: 'Instructor Hub', icon: <BarChart3 size={20} /> },
            { path: '/instructor/quiz-create', label: 'Quiz Management', icon: <BrainCircuit size={20} /> },
            { path: '/instructor/create', label: 'Create Course', icon: <PlusCircle size={20} /> },
            { path: '/instructor/students', label: 'Student Management', icon: <Users size={20} /> },
        ],
        admin: [
            { path: '/admin', label: 'Admin Console', icon: <ShieldCheck size={20} /> },
            { path: '/admin/users', label: 'User Control', icon: <UserPlus size={20} /> },
            { path: '/admin/analytics', label: 'Global Reports', icon: <PieChart size={20} /> },
        ],
        creator: [
            { path: '/creator', label: 'Content Studio', icon: <Video size={20} /> },
            { path: '/creator/assets', label: 'Media Library', icon: <FileText size={20} /> },
        ]
    };

    const NavItem = ({ item }) => {
        const isActive = location.pathname === item.path;
        return (
            <Link
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all no-underline group ${isActive
                    ? 'bg-primary text-white shadow-md'
                    : 'text-gray-600 hover:text-primary hover:bg-bg-secondary'
                    }`}
            >
                <span className={`${isActive ? 'text-white' : 'text-gray-400 group-hover:text-primary transition-colors'}`}>
                    {item.icon}
                </span>
                <span className="font-semibold">{item.label}</span>
            </Link>
        );
    };

    return (
        <aside className="w-64 h-screen sticky top-0 border-r border-gray-200 flex flex-col p-4 bg-bg-card z-40">
            <Link to="/" className="flex items-center gap-2 px-4 mb-10 mt-2 no-underline">
                <div className="bg-primary p-2 rounded-xl text-white">
                    <BookOpen size={24} />
                </div>
                <span className="text-xl font-bold tracking-tight text-gray-900">NovaLMS</span>
            </Link>

            <nav className="flex-1 space-y-8 overflow-y-auto pr-2 scrollbar-hide">
                <div>
                    <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Explore</p>
                    <div className="space-y-1">
                        {menuItems.general.map(item => <NavItem key={item.path} item={item} />)}
                    </div>
                </div>

                {/* Dynamic Role-Based Sections */}
                {userRole === 'student' && (
                    <div>
                        <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Student</p>
                        <div className="space-y-1">
                            {menuItems.student.map(item => <NavItem key={item.path} item={item} />)}
                        </div>
                    </div>
                )}

                {userRole === 'instructor' && (
                    <div>
                        <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Instructor</p>
                        <div className="space-y-1">
                            {menuItems.instructor.map(item => <NavItem key={item.path} item={item} />)}
                        </div>
                    </div>
                )}

                {userRole === 'admin' && (
                    <div>
                        <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Administration</p>
                        <div className="space-y-1">
                            {menuItems.admin.map(item => <NavItem key={item.path} item={item} />)}
                        </div>
                    </div>
                )}

                {userRole === 'creator' && (
                    <div>
                        <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Content Creator</p>
                        <div className="space-y-1">
                            {menuItems.creator.map(item => <NavItem key={item.path} item={item} />)}
                        </div>
                    </div>
                )}
            </nav>

            <div className="border-t border-gray-200 pt-4 space-y-1">
                <NavItem item={{ path: '/settings', label: 'Settings', icon: <Settings size={20} /> }} />
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:text-rose-600 hover:bg-rose-500/10 transition-all text-left group border-none bg-transparent cursor-pointer"
                >
                    <LogOut size={20} className="text-gray-400 group-hover:text-rose-600" />
                    <span className="font-semibold">Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
