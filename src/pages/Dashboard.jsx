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

const Dashboard = () => {
    const stats = [
        { label: 'Completed Courses', value: '4', icon: <Trophy className="text-yellow-500" />, color: 'rgba(234, 179, 8, 0.1)' },
        { label: 'Hours Learned', value: '128h', icon: <Clock className="text-blue-500" />, color: 'rgba(59, 130, 246, 0.1)' },
        { label: 'In Progress', value: '3', icon: <BookOpen className="text-purple-500" />, color: 'rgba(168, 85, 247, 0.1)' },
        { label: 'Current Streak', value: '12 Days', icon: <TrendingUp className="text-emerald-500" />, color: 'rgba(16, 185, 129, 0.1)' }
    ];

    const inProgress = [
        { title: 'Fullstack React Specialization', progress: 75, instructor: 'Sarah J.', lastActive: '2 hours ago' },
        { title: 'Advanced UX Research', progress: 40, instructor: 'Michael K.', lastActive: 'Yesterday' },
        { title: 'Python for Data Science', progress: 15, instructor: 'Dr. Emily', lastActive: '3 days ago' }
    ];

    return (
        <div className="px-6 py-8">
            <header className="mb-10">
                <h1 className="text-3xl font-bold mb-2">Welcome back, John! 👋</h1>
                <p className="text-slate-400">You're making great progress. Keep it up!</p>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="card py-6 flex items-center gap-4"
                    >
                        <div className="p-3 rounded-2xl" style={{ backgroundColor: stat.color }}>
                            {stat.icon}
                        </div>
                        <div>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <div className="text-sm text-slate-500">{stat.label}</div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Continue Learning */}
                <div className="lg:col-span-2">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold">Continue Learning</h2>
                        <button className="text-sm text-indigo-400 font-semibold hover:underline">View All</button>
                    </div>

                    <div className="space-y-4">
                        {inProgress.map((course, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ x: 5 }}
                                className="card p-5 group cursor-pointer"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="font-bold text-lg mb-1 group-hover:text-indigo-400 transition-colors">{course.title}</h3>
                                        <p className="text-sm text-slate-500">{course.instructor} • Last active {course.lastActive}</p>
                                    </div>
                                    <ChevronRight className="text-slate-600" />
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${course.progress}%` }}
                                            transition={{ duration: 1, delay: 0.5 }}
                                            className="h-full bg-gradient-to-r from-indigo-600 to-purple-600"
                                        />
                                    </div>
                                    <span className="text-sm font-bold text-slate-400">{course.progress}%</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Recent Achievements */}
                <div>
                    <h2 className="text-xl font-bold mb-6">Recent Achievements</h2>
                    <div className="card space-y-6">
                        {[1, 2, 3].map((_, i) => (
                            <div key={i} className="flex gap-4 items-center">
                                <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400">
                                    <Trophy size={20} />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-sm">Course Completed</h4>
                                    <p className="text-xs text-slate-500">UI/UX Foundations • 2 days ago</p>
                                </div>
                                <CheckCircle2 className="ml-auto text-emerald-500" size={18} />
                            </div>
                        ))}
                        <button className="w-full py-3 mt-4 border border-slate-800 rounded-xl text-sm font-semibold hover:bg-slate-800/50 transition-colors">
                            View All Achievements
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
