import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, PlayCircle, CheckCircle, Clock } from 'lucide-react';
import { courseVideos } from '../../services/courseVideoService';

const CoursePlayer = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [lessons, setLessons] = useState([]);
    const [activeLesson, setActiveLesson] = useState(null);

    useEffect(() => {
        // Fetch mock videos based on the URL course ID
        const fetchedLessons = courseVideos[id] || [];
        setLessons(fetchedLessons);
        if (fetchedLessons.length > 0) setActiveLesson(fetchedLessons[0]); // Default to first video
    }, [id]);

    if (!activeLesson) return null;

    return (
        <div className="max-w-[1600px] mx-auto space-y-6">
            {/* Header Navigation */}
            <header className="flex items-center gap-4 border-b border-gray-100 pb-4">
                <button
                    onClick={() => navigate('/courses')}
                    className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors font-medium text-sm bg-transparent border-none cursor-pointer p-0"
                >
                    <ArrowLeft size={16} className="text-gray-400" />
                    Back to Course Overview
                </button>
                <div className="h-6 w-px bg-gray-200"></div>
                <h1 className="text-xl font-bold text-gray-900 leading-tight">Course Learning Environment</h1>
            </header>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* LEFT SIDE: Video Player & Info */}
                <div className="flex-1 space-y-6">
                    {/* Video Player Container */}
                    <div className="bg-black rounded-3xl overflow-hidden aspect-video shadow-lg border border-gray-200 relative">
                        {activeLesson.videoUrl ? (
                            <iframe
                                className="w-full h-full absolute top-0 left-0"
                                src={activeLesson.videoUrl}
                                title={activeLesson.title}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-500">
                                Video Unavailable
                            </div>
                        )}
                    </div>

                    {/* Lesson Details */}
                    <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">
                        <div className="flex items-center gap-3 mb-4 text-sm text-gray-500 font-medium">
                            <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full border border-blue-100 uppercase tracking-wider text-xs font-bold">
                                Lesson {lessons.indexOf(activeLesson) + 1}
                            </span>
                            <span className="flex items-center gap-1"><Clock size={16} /> {activeLesson.duration}</span>
                        </div>
                        <h2 className="text-3xl font-black text-gray-900 mb-4">{activeLesson.title}</h2>
                        <p className="text-gray-600 leading-relaxed text-lg">
                            Watch the comprehensive lecture covering {activeLesson.title.toLowerCase()}. Follow along with the provided materials and pause the video to take notes. Ensure you complete the module before switching to the next lecture in the queue.
                        </p>
                    </div>
                </div>

                {/* RIGHT SIDE: Curriculum / Playlist */}
                <div className="w-full lg:w-[400px] xl:w-[480px] flex-shrink-0">
                    <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm sticky top-28 h-[calc(100vh-8rem)] flex flex-col">
                        <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Course Modules</h3>
                            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '25%' }}></div>
                            </div>
                            <p className="text-sm font-bold text-gray-500 text-right">25% Completed</p>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-2">
                            {lessons.map((lesson, index) => {
                                const isActive = activeLesson.id === lesson.id;
                                const isCompleted = index < lessons.indexOf(activeLesson); // Mock completion

                                return (
                                    <button
                                        key={lesson.id}
                                        onClick={() => setActiveLesson(lesson)}
                                        className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex gap-4 bg-white items-start group ${isActive
                                            ? 'border-primary ring-1 ring-primary shadow-md'
                                            : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50'
                                            }`}
                                    >
                                        <div className="mt-1 shrink-0">
                                            {isCompleted ? (
                                                <CheckCircle size={24} className="text-emerald-500" />
                                            ) : isActive ? (
                                                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white shadow-sm ring-4 ring-blue-50">
                                                    <PlayCircle size={14} fill="currentColor" />
                                                </div>
                                            ) : (
                                                <div className="w-6 h-6 rounded-full border-2 border-gray-300 group-hover:border-gray-400"></div>
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <h4 className={`font-bold text-sm mb-1 ${isActive ? 'text-primary' : 'text-gray-900 group-hover:text-primary transition-colors'}`}>
                                                {formatIndex(index + 1)}. {lesson.title}
                                            </h4>
                                            <div className="flex items-center gap-1 text-xs font-bold text-gray-400">
                                                <Clock size={12} /> {lesson.duration}
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Helper function
const formatIndex = (index) => {
    return index < 10 ? `0${index}` : index;
};

export default CoursePlayer;
