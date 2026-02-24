import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Clock, User, Play, ArrowRight } from 'lucide-react';
import { courses } from '../data/courses';
import { Link } from 'react-router-dom';

const Categories = ['All', 'Coding', 'Design', 'Data', 'Business', 'Marketing'];

const Courses = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredCourses = courses.filter(course => {
        const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
        return matchesCategory;
    });

    return (
        <div className="px-8 py-10">
            <header className="mb-10">
                <h1 className="text-3xl font-bold mb-2 text-gray-900">Explore Courses</h1>
                <p className="text-gray-500">Total of {filteredCourses.length} premium courses found</p>
            </header>

            {/* Categories */}
            <div className="flex gap-3 mb-10 overflow-x-auto pb-2 scrollbar-hide">
                {Categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-6 py-2 rounded-full font-medium transition-all whitespace-nowrap ${activeCategory === cat
                            ? 'bg-primary text-white shadow-glow'
                            : 'bg-white text-gray-600 border border-gray-200 hover:border-primary/50'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Course Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode='popLayout'>
                    {filteredCourses.map((course) => (
                        <Link key={course.id} to={`/course/${course.id}`} className="no-underline">
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                whileHover={{ y: -5 }}
                                className="card group cursor-pointer h-full flex flex-col bg-white"
                            >
                                <div className="relative aspect-video rounded-xl overflow-hidden mb-6">
                                    <img
                                        src={course.image}
                                        alt={course.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 left-4 glass px-3 py-1 text-xs font-bold uppercase tracking-wider text-gray-900">
                                        {course.category}
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 text-yellow-500 mb-2">
                                    <Star size={16} fill="currentColor" />
                                    <span className="font-bold">{course.rating}</span>
                                    <span className="text-gray-500 font-normal">({course.students})</span>
                                </div>

                                <h3 className="text-xl font-bold mb-4 leading-snug flex-1 text-gray-900">{course.title}</h3>

                                <div className="flex items-center gap-4 mb-6 text-sm text-gray-500">
                                    <div className="flex items-center gap-1">
                                        <User size={14} />
                                        {course.instructor}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Clock size={14} />
                                        {course.duration}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-6 border-t border-gray-100 mt-auto">
                                    <div className="btn-primary py-2 px-6 text-sm font-bold rounded-xl flex items-center gap-2">
                                        Enroll Now <ArrowRight size={16} />
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-500 text-xs font-medium uppercase tracking-wider text-center">
                                        <Play size={14} />
                                        {course.duration}
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </AnimatePresence>
            </div>

            {filteredCourses.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-gray-500 text-xl text-center">No courses found matching your criteria.</p>
                </div>
            )}
        </div>
    );
};

export default Courses;
