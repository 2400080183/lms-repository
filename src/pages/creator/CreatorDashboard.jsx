import React from 'react';
import { motion } from 'framer-motion';
import { Video, FileText, Share2, PlusCircle, PlayCircle, Eye, MessageSquare } from 'lucide-react';

const CreatorDashboard = () => {
    const assets = [
        { title: 'Intro to React Hooks', type: 'Video', size: '156MB', date: 'Oct 12, 2023', views: '2.4k' },
        { title: 'Project Assets Bundle', type: 'Archive', size: '2.4GB', date: 'Oct 10, 2023', views: '1.1k' },
        { title: 'Styling Guide PDF', type: 'Document', size: '14MB', date: 'Oct 08, 2023', views: '4.8k' }
    ];

    return (
        <div className="px-8 py-10">
            <header className="mb-10 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold mb-2 text-gray-900">Content Studio</h1>
                    <p className="text-gray-500">Manage your courses, media, and digital assets.</p>
                </div>
                <div className="flex gap-4">
                    <button className="px-6 py-3 border border-gray-200 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition-colors bg-white cursor-pointer">
                        Media Library
                    </button>
                    <button className="btn-primary">
                        <PlusCircle size={20} /> New Lesson
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-6">
                    <div className="card bg-white">
                        <h2 className="text-xl font-bold mb-6 text-gray-900">Recent Uploads</h2>
                        <div className="space-y-4">
                            {assets.map((asset, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-primary/50 transition-all cursor-pointer group">
                                    <div className="p-3 bg-primary/10 text-primary rounded-xl">
                                        {asset.type === 'Video' ? <Video size={20} /> : asset.type === 'Archive' ? <Share2 size={20} /> : <FileText size={20} />}
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-bold group-hover:text-primary transition-colors uppercase text-[10px] tracking-widest mb-0.5 text-gray-500">{asset.type}</div>
                                        <div className="text-lg font-bold text-gray-900">{asset.title}</div>
                                        <div className="text-sm text-gray-500">{asset.size} • {asset.date}</div>
                                    </div>
                                    <div className="flex items-center gap-4 px-4 text-gray-400">
                                        <div className="flex items-center gap-1"><Eye size={16} /> {asset.views}</div>
                                        <PlayCircle size={24} className="text-gray-300 group-hover:text-primary transition-colors" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="card bg-white">
                        <h2 className="text-xl font-bold mb-6 text-gray-900">Engagement</h2>
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                                        <MessageSquare size={20} />
                                    </div>
                                    <span className="font-bold text-gray-900">Total Comments</span>
                                </div>
                                <span className="text-2xl font-bold text-gray-900">142</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
                                        <Eye size={20} />
                                    </div>
                                    <span className="font-bold text-gray-900">Avg. Watch Time</span>
                                </div>
                                <span className="text-2xl font-bold text-gray-900">18m</span>
                            </div>
                        </div>
                    </div>

                    <div className="card bg-primary border-none text-white shadow-lg">
                        <h3 className="text-xl font-bold mb-2">Creator Tips</h3>
                        <p className="text-blue-100 text-sm mb-6 leading-relaxed">
                            Adding interactive quizzes every 5 minutes increase student retention by 40%.
                        </p>
                        <button className="w-full py-3 bg-white text-primary rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors border-none cursor-pointer">
                            Read Guide
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreatorDashboard;
