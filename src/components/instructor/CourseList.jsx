import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit2, Trash2, Clock, Tag } from 'lucide-react';

const CourseList = ({ courses, onEdit, onDelete }) => {
    const navigate = useNavigate();

    if (courses.length === 0) {
        return (
            <div className="text-center py-12 bg-gray-50 rounded-2xl border border-gray-200">
                <p className="text-gray-500 font-medium text-lg">No courses found.</p>
                <p className="text-gray-400 mt-2">Add your first course to get started.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {courses.map((course) => (
                <div
                    key={course.id}
                    onClick={() => navigate(`/instructor/course/${course.id}`)}
                    className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow group flex flex-col h-full cursor-pointer hover:border-gray-300"
                >
                    <div className="flex justify-between items-start mb-6">
                        <h4 className="font-bold text-lg text-gray-900 leading-tight pr-4">{course.title}</h4>
                        <div className="flex gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shrink-0">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onEdit(course);
                                }}
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border-none bg-transparent cursor-pointer flex items-center justify-center"
                                title="Edit Course"
                            >
                                <Edit2 size={16} />
                            </button>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onDelete(course.id);
                                }}
                                className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors border-none bg-transparent cursor-pointer flex items-center justify-center"
                                title="Delete Course"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>

                    <div className="space-y-3 mt-auto">
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                            <div className="bg-gray-100 p-1.5 rounded-lg">
                                <Tag size={14} className="text-gray-500" />
                            </div>
                            <span className="font-medium">{course.category}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                            <div className="bg-gray-100 p-1.5 rounded-lg">
                                <Clock size={14} className="text-gray-500" />
                            </div>
                            <span className="font-medium">{course.duration} Weeks</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default CourseList;
