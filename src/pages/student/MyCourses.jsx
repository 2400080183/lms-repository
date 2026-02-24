import React, { useState, useEffect } from 'react';
import { PlayCircle, Award, User, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getMyCourses } from '../../services/studentCourseService';

const MyCourses = () => {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        setCourses(getMyCourses());
    }, []);

    return (
        <div className="space-y-8">
            <header className="mb-8 flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold mb-2 text-gray-900">My Learning</h1>
                    <p className="text-gray-500 font-medium">Continue where you left off and track your progress.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {courses.length > 0 ? (
                    courses.map((course) => (
                        <div key={course.id} className="card bg-white h-full flex flex-col group hover:-translate-y-1 transition-transform duration-300">
                            <div className="relative aspect-video rounded-xl overflow-hidden mb-6">
                                <img
                                    src={course.image}
                                    alt={course.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <Link to={`/course/${course.id}`} className="bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-xl font-bold border border-white/30 flex items-center gap-2 hover:bg-white/30 transition-colors no-underline">
                                        <PlayCircle size={20} /> Resume
                                    </Link>
                                </div>
                            </div>

                            <div className="flex-1 flex flex-col">
                                <h3 className="text-xl font-bold mb-4 leading-snug text-gray-900 line-clamp-2">{course.title}</h3>

                                <div className="flex items-center gap-4 mb-6 text-sm text-gray-500 font-medium">
                                    <div className="flex items-center gap-1.5">
                                        <User size={16} />
                                        {course.instructor}
                                    </div>
                                </div>

                                <div className="mt-auto pt-6 border-t border-gray-100 gap-3 flex flex-col">
                                    <div className="flex justify-between text-sm mb-1 font-bold">
                                        <span className="text-gray-700">Completion</span>
                                        <span className="text-primary">{course.progress}%</span>
                                    </div>
                                    <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                                        <div
                                            className="bg-primary h-2.5 rounded-full relative"
                                            style={{ width: `${course.progress}%` }}
                                        >
                                            <div className="absolute inset-0 bg-white/20 w-full overflow-hidden"></div>
                                        </div>
                                    </div>

                                    <Link
                                        to={`/course/${course.id}`}
                                        className="mt-4 w-full py-3.5 bg-blue-50 hover:bg-primary text-primary hover:text-white rounded-xl font-bold transition-colors border-none text-center no-underline flex items-center justify-center gap-2"
                                    >
                                        <PlayCircle size={18} /> Continue Learning
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full py-16 text-center text-gray-500">
                        <Award size={48} className="mx-auto mb-4 text-gray-300" />
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No Courses Yet</h3>
                        <p className="mb-6 font-medium">Browse our catalog to start learning today.</p>
                        <Link to="/courses" className="btn-primary inline-flex no-underline">Explore Courses</Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyCourses;
