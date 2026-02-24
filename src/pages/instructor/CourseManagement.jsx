import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PlusCircle } from 'lucide-react';
import CourseList from '../../components/instructor/CourseList';
import CourseForm from '../../components/instructor/CourseForm';

const CourseManagement = () => {
    const [courses, setCourses] = useState([
        { id: 1, title: 'Advanced React Patterns', category: 'Computer Science', duration: '8' },
        { id: 2, title: 'UX Design Systems', category: 'Design', duration: '6' },
        { id: 3, title: 'Node.js Backend Architecture', category: 'Engineering', duration: '12' },
    ]);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);

    const handleDelete = (id) => {
        setCourses(courses.filter(c => c.id !== id));
    };

    const handleSave = (courseData) => {
        if (editingCourse) {
            setCourses(courses.map(c => c.id === editingCourse.id ? { ...courseData, id: c.id } : c));
        } else {
            setCourses([...courses, { ...courseData, id: Date.now() }]);
        }
        setIsFormOpen(false);
        setEditingCourse(null);
    };

    const openEditForm = (course) => {
        setEditingCourse(course);
        setIsFormOpen(true);
    };

    const openAddForm = () => {
        setEditingCourse(null);
        setIsFormOpen(true);
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
                <div>
                    <h1 className="text-3xl font-bold mb-2 text-gray-900">Course Management</h1>
                    <p className="text-gray-500 font-medium">Create, edit, and organize your courses.</p>
                </div>
                <button onClick={openAddForm} className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-blue-700 transition-colors border-none cursor-pointer shadow-md whitespace-nowrap">
                    <PlusCircle size={20} /> Add New Course
                </button>
            </div>

            <CourseList
                courses={courses}
                onEdit={openEditForm}
                onDelete={handleDelete}
            />

            {isFormOpen && (
                <CourseForm
                    initialData={editingCourse}
                    onSave={handleSave}
                    onClose={() => setIsFormOpen(false)}
                />
            )}
        </motion.div>
    );
};

export default CourseManagement;
