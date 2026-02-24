import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Tag, Clock, Users, ArrowLeft, Edit2, Trash2, PlayCircle, FileText, CheckCircle } from 'lucide-react';

const CourseDetails = () => {
    const { courseId } = useParams();
    const navigate = useNavigate();

    // In a real app, this would be fetched from an API using the courseId
    const course = {
        id: courseId,
        title: 'Advanced React Patterns',
        description: 'Master the most advanced techniques in React. Learn about Higher-Order Components, Render Props, Custom Hooks, and state management at scale to build resilient and highly maintainable React applications for enterprise systems.',
        category: 'Computer Science',
        duration: '8',
        students: 450,
        status: 'Active',
        modules: 12,
        lessons: 48
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            {/* Header Navigation */}
            <button
                onClick={() => navigate('/instructor')}
                className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors font-medium text-sm bg-transparent border-none cursor-pointer p-0"
            >
                <ArrowLeft size={16} className="text-gray-400" />
                Back to Dashboard
            </button>

            {/* Course Header Hero */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm flex flex-col md:flex-row gap-8 items-start justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-50 to-emerald-50 rounded-full blur-3xl -z-10 -translate-y-1/2 translate-x-1/3"></div>

                <div className="space-y-4 max-w-2xl">
                    <div className="flex items-center gap-3">
                        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-600 border border-emerald-100">
                            {course.status}
                        </span>
                        <div className="flex items-center gap-2 text-sm text-gray-500 font-medium bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
                            <Tag size={14} className="text-gray-400" />
                            {course.category}
                        </div>
                    </div>

                    <h1 className="text-4xl font-black text-gray-900 leading-tight tracking-tight">
                        {course.title}
                    </h1>

                    <p className="text-gray-600 leading-relaxed text-lg">
                        {course.description}
                    </p>

                    <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-2 text-gray-600 font-medium">
                            <Clock size={18} className="text-primary" />
                            {course.duration} Weeks
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 font-medium">
                            <Users size={18} className="text-amber-500" />
                            {course.students} Enrolled
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 font-medium">
                            <PlayCircle size={18} className="text-purple-500" />
                            {course.lessons} Lessons
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-3 shrink-0 w-full md:w-auto">
                    <button className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-900 border border-gray-200 rounded-xl font-bold hover:bg-gray-50 transition-colors cursor-pointer shadow-sm">
                        <Edit2 size={18} className="text-blue-600" /> Edit Details
                    </button>
                    <button className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-rose-600 border border-rose-100 rounded-xl font-bold hover:bg-rose-50 hover:border-rose-200 transition-colors cursor-pointer shadow-sm">
                        <Trash2 size={18} /> Delete Course
                    </button>
                </div>
            </motion.div>

            {/* Course Content Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Modules/Curriculum */}
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900">Course Curriculum</h2>

                    <div className="space-y-4">
                        {[1, 2, 3].map((module) => (
                            <div key={module} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                <div className="p-5 flex items-center justify-between bg-gray-50/50 border-b border-gray-100 cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center font-bold text-gray-900">
                                            {module}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900">Module {module}: Fundamentals</h4>
                                            <p className="text-sm text-gray-500">4 Lessons • 2h 40m</p>
                                        </div>
                                    </div>
                                    <button className="text-sm font-bold text-primary bg-blue-50 px-4 py-2 rounded-lg border-none cursor-pointer">
                                        Manage
                                    </button>
                                </div>
                                <div className="p-2">
                                    {['Intro to Concepts', 'Core Principles', 'Practical Steps'].map((lesson, i) => (
                                        <div key={i} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer group">
                                            <div className="text-gray-400 group-hover:text-primary transition-colors">
                                                <FileText size={18} />
                                            </div>
                                            <span className="text-gray-700 font-medium flex-1">{lesson}</span>
                                            <span className="text-xs text-gray-400 font-bold bg-white px-2 py-1 rounded border border-gray-200 group-hover:border-blue-100 group-hover:text-blue-500 transition-colors">
                                                12:00
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}

                        <button className="w-full py-4 border-2 border-dashed border-gray-300 rounded-2xl text-gray-500 font-bold hover:text-primary hover:border-primary hover:bg-blue-50/50 transition-colors flex items-center justify-center gap-2 cursor-pointer bg-transparent">
                            <CheckCircle size={20} /> Add New Module
                        </button>
                    </div>
                </div>

                {/* Right: Quick Stats */}
                <div className="space-y-6">
                    <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm shrink-0 sticky top-28">
                        <h3 className="text-lg font-bold text-gray-900 mb-6">Quick Overview</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center py-3 border-b border-gray-100">
                                <span className="text-gray-500 font-medium">Total Modules</span>
                                <span className="font-bold text-gray-900">{course.modules}</span>
                            </div>
                            <div className="flex justify-between items-center py-3 border-b border-gray-100">
                                <span className="text-gray-500 font-medium">Total Lessons</span>
                                <span className="font-bold text-gray-900">{course.lessons}</span>
                            </div>
                            <div className="flex justify-between items-center py-3 border-b border-gray-100">
                                <span className="text-gray-500 font-medium">Completion Rate</span>
                                <span className="font-bold text-emerald-600">68%</span>
                            </div>
                            <div className="flex justify-between items-center py-3">
                                <span className="text-gray-500 font-medium">Avg Review</span>
                                <span className="font-bold text-amber-500">4.9/5.0</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetails;
