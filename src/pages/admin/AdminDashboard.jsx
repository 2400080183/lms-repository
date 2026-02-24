import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Users, PieChart, Activity, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { getPendingApprovals } from '../../services/adminService';

const AdminDashboard = () => {
    const [approvals, setApprovals] = useState([]);
    const [notification, setNotification] = useState(null);

    useEffect(() => {
        // Load mock data from our local service initially
        setApprovals(getPendingApprovals());
    }, []);

    const showNotification = (message, type = 'success') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 3000);
    };

    const handleApprove = (id) => {
        setApprovals(prev => prev.filter(item => item.id !== id));
        showNotification('Instructor request approved successfully');
    };

    const handleDeny = (id) => {
        if (window.confirm("Are you sure you want to deny this instructor request?")) {
            setApprovals(prev => prev.filter(item => item.id !== id));
            showNotification('Instructor request denied', 'error');
        }
    };

    const stats = [
        { label: 'Total Users', value: '24,512', icon: <Users size={24} />, color: 'rgba(37, 99, 235, 0.1)', text: 'text-blue-600' },
        { label: 'Active Sessions', value: '1,204', icon: <Activity size={24} />, color: 'rgba(5, 150, 105, 0.1)', text: 'text-emerald-600' },
        { label: 'Platform Growth', value: '+12.5%', icon: <PieChart size={24} />, color: 'rgba(225, 29, 72, 0.1)', text: 'text-rose-600' },
        { label: 'Security Status', value: 'Optimal', icon: <ShieldCheck size={24} />, color: 'rgba(59, 130, 246, 0.1)', text: 'text-blue-500' }
    ];

    return (
        <div className="px-8 py-10 relative">
            <AnimatePresence>
                {notification && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, x: '-50%' }}
                        animate={{ opacity: 1, y: 0, x: '-50%' }}
                        exit={{ opacity: 0, y: -20, x: '-50%' }}
                        className={`fixed top-8 left-1/2 z-50 px-6 py-3 rounded-full font-bold shadow-lg flex items-center gap-2 ${notification.type === 'error' ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-white'
                            }`}
                    >
                        {notification.type === 'error' ? <AlertTriangle size={18} /> : <CheckCircle2 size={18} />}
                        {notification.message}
                    </motion.div>
                )}
            </AnimatePresence>

            <header className="mb-10 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold mb-2 text-gray-900">System Administration</h1>
                    <p className="text-gray-500">Oversee platform health and user management.</p>
                </div>
                <button className="btn-primary">
                    System Maintenance
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="card py-6 bg-white"
                    >
                        <div className="flex items-center gap-4">
                            <div className={`p-4 rounded-2xl ${stat.text}`} style={{ backgroundColor: stat.color }}>
                                {stat.icon}
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                                <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div className="card bg-white">
                    <h2 className="text-xl font-bold mb-6 text-gray-900">Pending Approvals</h2>
                    <div className="space-y-4">
                        <AnimatePresence>
                            {approvals.length > 0 ? (
                                approvals.map(approval => (
                                    <motion.div
                                        key={approval.id}
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0, marginBottom: 0, overflow: 'hidden' }}
                                        className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 mb-4"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600 border border-gray-300">
                                                {approval.name.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="font-bold text-gray-900 text-sm">{approval.name}</div>
                                                <div className="text-sm text-gray-500">{approval.email}</div>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleApprove(approval.id)}
                                                className="px-4 py-2 bg-emerald-500/10 text-emerald-600 rounded-lg font-bold text-sm hover:bg-emerald-600 hover:text-white transition-all border-none cursor-pointer"
                                            >
                                                Approve
                                            </button>
                                            <button
                                                onClick={() => handleDeny(approval.id)}
                                                className="px-4 py-2 bg-rose-500/10 text-rose-600 rounded-lg font-bold text-sm hover:bg-rose-600 hover:text-white transition-all border-none cursor-pointer"
                                            >
                                                Deny
                                            </button>
                                        </div>
                                    </motion.div>
                                ))
                            ) : (
                                <p className="text-center py-8 text-gray-500 font-medium">No pending approvals at this time.</p>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                <div className="card bg-white">
                    <h2 className="text-xl font-bold mb-6 text-gray-900">Security Logs</h2>
                    <div className="space-y-4">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-2xl transition-colors cursor-default">
                                <div className={i === 1 ? 'text-rose-600' : 'text-emerald-600'}>
                                    {i === 1 ? <AlertTriangle size={20} /> : <CheckCircle2 size={20} />}
                                </div>
                                <div className="flex-1">
                                    <div className="text-sm font-bold text-gray-900">{i === 1 ? 'Failed login attempt from IP 192.168.1.1' : 'Successful background backup'}</div>
                                    <div className="text-xs text-gray-500 font-medium">Today at 1{i}:45 PM</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
