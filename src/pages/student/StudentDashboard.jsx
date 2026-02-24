import React from 'react';
import { motion } from 'framer-motion';
import {
    Trophy,
    Clock,
    BookOpen,
    TrendingUp,
    ChevronRight,
    CheckCircle2
} from 'lucide-react';

const StudentDashboard = () => {
    const stats = [
        { label: 'Completed Courses', value: '4', icon: <Trophy className="text-amber-500" />, color: 'rgba(245, 158, 11, 0.1)' },
        { label: 'Hours Learned', value: '128h', icon: <Clock className="text-blue-600" />, color: 'rgba(37, 99, 235, 0.1)' },
        { label: 'In Progress', value: '3', icon: <BookOpen className="text-blue-700" />, color: 'rgba(29, 78, 216, 0.1)' },
        { label: 'Current Streak', value: '12 Days', icon: <TrendingUp className="text-emerald-600" />, color: 'rgba(5, 150, 105, 0.1)' }
    ];

    const inProgress = [
        { title: 'Fullstack React Specialization', progress: 75, instructor: 'Sarah J.', lastActive: '2 hours ago' },
        { title: 'Advanced UX Research', progress: 40, instructor: 'Michael K.', lastActive: 'Yesterday' },
        { title: 'Python for Data Science', progress: 15, instructor: 'Dr. Emily', lastActive: '3 days ago' }
    ];

    return (
        <div className="px-6 py-8">
            <header className="mb-10">
                <h1 className="text-3xl font-bold mb-2 text-gray-900">Student Dashboard 👋</h1>
                <p className="text-gray-500">Manage your learning journey and track progress.</p>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="card py-6 flex items-center gap-4 bg-white"
                    >
                        <div className="p-3 rounded-2xl" style={{ backgroundColor: stat.color }}>
                            {stat.icon}
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                            <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* My Courses Section */}
                <div className="lg:col-span-2">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-gray-900">My Courses</h2>
                        <button className="text-sm text-primary font-bold hover:underline bg-transparent border-none cursor-pointer">View All</button>
                    </div>

                    <div className="space-y-4">
                        {inProgress.map((course, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ x: 5 }}
                                className="card p-5 group cursor-pointer bg-white"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors text-gray-900">{course.title}</h3>
                                        <p className="text-sm text-gray-500">{course.instructor} • Last active {course.lastActive}</p>
                                    </div>
                                    <ChevronRight className="text-gray-400 group-hover:text-primary transition-colors" />
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${course.progress}%` }}
                                            transition={{ duration: 1, delay: 0.5 }}
                                            className="h-full bg-primary"
                                        />
                                    </div>
                                    <span className="text-sm font-bold text-gray-500">{course.progress}%</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Progress Section */}
                <div>
                    <h2 className="text-xl font-bold mb-6 text-gray-900">Learning Activity</h2>
                    <div className="card space-y-6 bg-white">
                        {[1, 2, 3].map((_, i) => (
                            <div key={i} className="flex gap-4 items-center">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 text-primary">
                                    <CheckCircle2 size={20} />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-semibold text-sm text-gray-900">Chapter Completed</h4>
                                    <p className="text-xs text-gray-500">React Hooks Basics • 2 hours ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
