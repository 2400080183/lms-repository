import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Play,
    CheckCircle2,
    ChevronLeft,
    MessageSquare,
    FileText,
    Share2,
    Settings,
    Maximize
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

const CoursePlayer = () => {
    const { id } = useParams();
    const [activeLesson, setActiveLesson] = useState(0);

    const lessons = [
        { title: "Introduction to the Course", duration: "05:20", completed: true },
        { title: "Setting up your Environment", duration: "12:45", completed: true },
        { title: "Understanding the Core Concepts", duration: "25:10", completed: false },
        { title: "Building your first Project", duration: "45:00", completed: false },
        { title: "Advanced Techniques", duration: "32:15", completed: false },
        { title: "Testing and Debugging", duration: "18:30", completed: false },
        { title: "Deployment and Final Words", duration: "10:00", completed: false },
    ];

    return (
        <div className="flex flex-col lg:flex-row h-[calc(100vh-var(--nav-height)-2rem)] gap-4 px-6 mb-8 mt-4">
            {/* Video Side */}
            <div className="flex-1 flex flex-col gap-4 overflow-hidden">
                <div className="relative aspect-video bg-black rounded-3xl overflow-hidden group">
                    {/* Mock Video Player */}
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-900">
                        <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md cursor-pointer hover:scale-110 transition-transform">
                            <Play size={40} fill="white" className="ml-1" />
                        </div>
                    </div>

                    {/* Video Controls Mockup */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="flex items-center gap-6">
                            <Play size={24} fill="white" />
                            <div className="w-48 h-1 bg-white/30 rounded-full overflow-hidden">
                                <div className="w-1/3 h-full bg-primary" />
                            </div>
                            <span className="text-sm font-medium">12:30 / {lessons[activeLesson].duration}</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <Settings size={20} />
                            <Maximize size={20} />
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                    <div className="flex items-center justify-between mb-6">
                        <h1 className="text-2xl font-bold text-gray-900">{lessons[activeLesson].title}</h1>
                        <div className="flex gap-4">
                            <button className="p-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors border-none cursor-pointer text-gray-600">
                                <Share2 size={20} />
                            </button>
                            <button className="btn-primary">
                                Complete & Next
                            </button>
                        </div>
                    </div>

                    <div className="flex gap-8 border-b border-gray-100 mb-8">
                        {['Overview', 'Resources', 'Notes', 'Reviews'].map((tab, i) => (
                            <button key={tab} className={`pb-4 text-sm font-semibold transition-colors relative bg-transparent border-none cursor-pointer ${i === 0 ? 'text-primary' : 'text-gray-500 hover:text-gray-900'}`}>
                                {tab}
                                {i === 0 && <span className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full" />}
                            </button>
                        ))}
                    </div>

                    <div className="text-gray-600 leading-relaxed max-w-4xl">
                        <p className="mb-4">
                            In this lesson, we'll dive deep into the fundamental concepts of the course. We'll explore how everything fits together and set the foundation for the projects we'll be building.
                        </p>
                        <p>
                            Make sure you have downloaded the project files from the resources tab before starting. Follow along with the code examples and don't hesitate to ask questions in the community forum.
                        </p>
                    </div>
                </div>
            </div>

            {/* Playlist Side */}
            <div className="w-full lg:w-96 flex flex-col gap-4">
                <div className="card h-full flex flex-col p-6 bg-white">
                    <div className="flex items-center gap-4 mb-6">
                        <Link to="/courses" className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600">
                            <ChevronLeft size={20} />
                        </Link>
                        <h2 className="text-xl font-bold text-gray-900">Course Content</h2>
                    </div>

                    <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-3">
                        {lessons.map((lesson, i) => (
                            <div
                                key={i}
                                onClick={() => setActiveLesson(i)}
                                className={`p-4 rounded-2xl cursor-pointer border transition-all ${activeLesson === i
                                    ? 'bg-primary/5 border-primary/30 shadow-sm'
                                    : 'bg-white border-gray-100 hover:border-gray-300'
                                    }`}
                            >
                                <div className="flex items-start gap-4">
                                    <div className="mt-1">
                                        {lesson.completed ? (
                                            <CheckCircle2 size={18} className="text-emerald-500" />
                                        ) : (
                                            <div className="w-[18px] h-[18px] rounded-full border-2 border-gray-200" />
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className={`text-sm font-semibold mb-1 ${activeLesson === i ? 'text-primary' : 'text-gray-700'}`}>
                                            {i + 1}. {lesson.title}
                                        </h4>
                                        <div className="flex items-center gap-3 text-xs text-gray-500">
                                            <span className="flex items-center gap-1"><Play size={10} /> {lesson.duration}</span>
                                            <span className="flex items-center gap-1"><FileText size={10} /> Resources</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 pt-6 border-t border-gray-100">
                        <button className="w-full py-4 bg-gray-50 text-gray-700 rounded-2xl flex items-center justify-center gap-3 font-bold hover:bg-gray-100 transition-colors border-none cursor-pointer">
                            <MessageSquare size={18} />
                            Ask a Question
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoursePlayer;
