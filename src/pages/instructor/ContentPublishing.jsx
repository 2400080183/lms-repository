import React, { useState, useEffect } from 'react';
import {
    FileText,
    Video as VideoIcon,
    Link as LinkIcon,
    Plus,
    Trash2,
    Edit,
    Send,
    MoreVertical,
    CheckCircle,
    Clock,
    Upload
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    getContent,
    addContent,
    deleteContent,
    updateContent,
    MOCK_COURSES
} from '../../services/contentService';

const ContentPublishing = () => {
    const [contents, setContents] = useState([]);
    const [isAdding, setIsAdding] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({
        courseId: '',
        title: '',
        type: 'video',
        url: '',
        fileName: ''
    });

    useEffect(() => {
        setContents(getContent());
    }, []);

    const resetForm = () => {
        setFormData({
            courseId: '',
            title: '',
            type: 'video',
            url: '',
            fileName: ''
        });
        setIsAdding(false);
        setEditingItem(null);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const course = MOCK_COURSES.find(c => c.id === parseInt(formData.courseId));
        const dataToSave = {
            ...formData,
            courseName: course ? course.title : 'Unknown Course'
        };

        if (editingItem) {
            const updated = updateContent(editingItem.id, dataToSave);
            setContents(updated);
        } else {
            const newItem = addContent(dataToSave);
            setContents([newItem, ...contents]);
        }
        resetForm();
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this content?')) {
            const updated = deleteContent(id);
            setContents(updated);
        }
    };

    const handleEdit = (item) => {
        setEditingItem(item);
        setFormData({
            courseId: item.courseId.toString(),
            title: item.title,
            type: item.type,
            url: item.url || '',
            fileName: item.fileName || ''
        });
        setIsAdding(true);
    };

    const getTypeIcon = (type) => {
        switch (type) {
            case 'pdf': return <FileText className="text-rose-500" size={20} />;
            case 'video': return <VideoIcon className="text-blue-500" size={20} />;
            case 'link': return <LinkIcon className="text-emerald-500" size={20} />;
            default: return <FileText size={20} />;
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">Content Publishing</h1>
                    <p className="text-gray-500 font-medium mt-1">Manage and release learning materials across your courses.</p>
                </div>
                {!isAdding && (
                    <button
                        onClick={() => setIsAdding(true)}
                        className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md active:scale-95 border-none cursor-pointer"
                    >
                        <Plus size={20} />
                        Publish New Content
                    </button>
                )}
            </div>

            {/* Content Form Card */}
            <AnimatePresence>
                {isAdding && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="bg-white p-8 rounded-2xl border border-gray-100 shadow-xl overflow-hidden"
                    >
                        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-50">
                            <h3 className="text-xl font-bold text-gray-900">
                                {editingItem ? 'Edit Content' : 'Publish New Learning Material'}
                            </h3>
                            <button
                                onClick={resetForm}
                                className="text-gray-400 hover:text-gray-600 bg-transparent border-none cursor-pointer"
                            >
                                Cancel
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Target Course</label>
                                <select
                                    required
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors font-medium text-gray-900"
                                    value={formData.courseId}
                                    onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
                                >
                                    <option value="">Select a Course</option>
                                    {MOCK_COURSES.map(course => (
                                        <option key={course.id} value={course.id}>{course.title}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Content Title</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="e.g. Introduction to Hooks"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors font-medium text-gray-900"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Content Type</label>
                                <div className="grid grid-cols-3 gap-3">
                                    {['video', 'pdf', 'link'].map(type => (
                                        <button
                                            key={type}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, type })}
                                            className={`py-3 rounded-xl border font-bold flex flex-col items-center justify-center gap-2 transition-all capitalize ${formData.type === type
                                                    ? 'bg-blue-50 border-primary text-primary'
                                                    : 'bg-white border-gray-100 text-gray-500 hover:border-gray-200'
                                                } cursor-pointer`}
                                        >
                                            {getTypeIcon(type)}
                                            <span className="text-xs uppercase tracking-wider">{type}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2 flex flex-col justify-end">
                                {formData.type === 'video' && (
                                    <>
                                        <label className="text-sm font-bold text-gray-700">Video Provider URL</label>
                                        <input
                                            required
                                            type="url"
                                            placeholder="YouTube / Vimeo link"
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors font-medium text-gray-900"
                                            value={formData.url}
                                            onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                                        />
                                    </>
                                )}
                                {formData.type === 'pdf' && (
                                    <div className="relative h-[50px] group">
                                        <input
                                            type="file"
                                            accept=".pdf"
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                            onChange={(e) => setFormData({ ...formData, fileName: e.target.files[0]?.name })}
                                        />
                                        <div className="absolute inset-0 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center gap-2 text-gray-500 font-medium group-hover:border-primary transition-colors">
                                            <Upload size={18} />
                                            {formData.fileName || 'Choose PDF File'}
                                        </div>
                                    </div>
                                )}
                                {formData.type === 'link' && (
                                    <>
                                        <label className="text-sm font-bold text-gray-700">External Resource URL</label>
                                        <input
                                            required
                                            type="url"
                                            placeholder="https://example.com/resource"
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors font-medium text-gray-900"
                                            value={formData.url}
                                            onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                                        />
                                    </>
                                )}
                            </div>

                            <div className="md:col-span-2 pt-4 flex justify-end">
                                <button
                                    type="submit"
                                    className="flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg active:scale-95 border-none cursor-pointer"
                                >
                                    <Send size={18} />
                                    {editingItem ? 'Update Content' : 'Publish Content'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* List Section */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 px-2">
                    <Clock size={16} className="text-gray-400" />
                    <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Recently Published Materials</h2>
                </div>

                <div className="grid gap-4">
                    {contents.length === 0 ? (
                        <div className="py-20 text-center border-2 border-dashed border-gray-100 rounded-2xl bg-gray-50/30">
                            <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Plus className="text-gray-400" size={30} />
                            </div>
                            <h3 className="font-bold text-gray-900">No content published yet</h3>
                            <p className="text-gray-500 text-sm mt-1">Start by publishing your first learning material.</p>
                        </div>
                    ) : (
                        contents.map(item => (
                            <motion.div
                                layout
                                key={item.id}
                                className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 group"
                            >
                                <div className="flex items-center gap-5">
                                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${item.type === 'pdf' ? 'bg-rose-50' :
                                            item.type === 'video' ? 'bg-blue-50' : 'bg-emerald-50'
                                        }`}>
                                        {getTypeIcon(item.type)}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 text-lg group-hover:text-primary transition-colors">
                                            {item.title}
                                        </h4>
                                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                                            <span className="text-xs font-bold text-gray-400 flex items-center gap-1">
                                                <CheckCircle size={12} className="text-gray-300" />
                                                {item.courseName}
                                            </span>
                                            <span className="text-xs font-bold text-gray-400">
                                                • {item.publishDate}
                                            </span>
                                            {item.url && (
                                                <span className="text-xs font-medium text-blue-500 truncate max-w-[200px]">
                                                    • {item.url}
                                                </span>
                                            )}
                                            {item.fileName && (
                                                <span className="text-xs font-medium text-rose-500 truncate max-w-[200px]">
                                                    • {item.fileName}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => handleEdit(item)}
                                        className="p-2.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors bg-transparent border-none cursor-pointer"
                                        title="Edit"
                                    >
                                        <Edit size={18} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(item.id)}
                                        className="p-2.5 rounded-lg hover:bg-rose-50 text-gray-400 hover:text-rose-600 transition-colors bg-transparent border-none cursor-pointer"
                                        title="Delete"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default ContentPublishing;

