import React, { useState, useEffect } from 'react';
import ProgressBarChart from '../../components/charts/ProgressBarChart';
import { getCourseProgress } from '../../services/progressService';
import { BarChart3, Info } from 'lucide-react';

const ProgressTracking = () => {
    const [progressData, setProgressData] = useState([]);

    useEffect(() => {
        const data = getCourseProgress();
        setProgressData(data);
    }, []);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">Progress Tracking</h1>
                    <p className="text-gray-500 font-medium mt-1">Monitor student analytics, completion rates, and performance.</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold border border-blue-100">
                    <BarChart3 className="w-4 h-4" />
                    Live Analytics
                </div>
            </div>

            <div className="grid lg:grid-cols-1 gap-8">
                {/* Chart Card */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                Course Completion Overview
                                <Info className="w-4 h-4 text-gray-400 cursor-help" />
                            </h3>
                            <p className="text-gray-500 text-sm mt-1">
                                Average students completion percentage across all active courses.
                            </p>
                        </div>
                    </div>

                    <div className="bg-gray-50/50 p-6 rounded-xl border border-gray-100">
                        <ProgressBarChart data={progressData} />
                    </div>

                    <div className="mt-8 grid md:grid-cols-3 gap-6 pt-8 border-t border-gray-100">
                        <div className="space-y-1">
                            <p className="text-sm text-gray-500 font-medium">Top Performing Course</p>
                            <p className="text-lg font-bold text-blue-600">Node.js Backend</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm text-gray-500 font-medium">Average Completion</p>
                            <p className="text-lg font-bold text-gray-900">65%</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm text-gray-500 font-medium">Total Students Tracked</p>
                            <p className="text-lg font-bold text-gray-900">1,240</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProgressTracking;

