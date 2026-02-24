import React, { useState, useEffect } from 'react';
import {
    Plus,
    Trash2,
    Save,
    FileText,
    Clock,
    Layout,
    PlusCircle,
    ChevronDown,
    BrainCircuit,
    AlertCircle,
    CheckCircle2,
    X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MOCK_COURSES } from '../../services/contentService';
import { saveQuiz, getQuizzes, deleteQuiz, SECTIONS } from '../../services/quizService';

const QuizCreator = () => {
    const [quizzes, setQuizzes] = useState([]);
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const initialFormState = {
        title: '',
        courseId: MOCK_COURSES[0].id,
        section: SECTIONS[0],
        duration: 30,
        questions: [
            { id: Date.now(), text: '', options: { A: '', B: '', C: '', D: '' }, correctAnswer: 'A' }
        ]
    };

    const [formData, setFormData] = useState(initialFormState);

    useEffect(() => {
        setQuizzes(getQuizzes());
    }, []);

    const handleAddQuestion = () => {
        setFormData({
            ...formData,
            questions: [
                ...formData.questions,
                { id: Date.now(), text: '', options: { A: '', B: '', C: '', D: '' }, correctAnswer: 'A' }
            ]
        });
    };

    const handleRemoveQuestion = (id) => {
        if (formData.questions.length > 1) {
            setFormData({
                ...formData,
                questions: formData.questions.filter(q => q.id !== id)
            });
        }
    };

    const handleQuestionChange = (id, field, value) => {
        setFormData({
            ...formData,
            questions: formData.questions.map(q =>
                q.id === id ? { ...q, [field]: value } : q
            )
        });
    };

    const handleOptionChange = (qId, optionKey, value) => {
        setFormData({
            ...formData,
            questions: formData.questions.map(q =>
                q.id === qId ? {
                    ...q,
                    options: { ...q.options, [optionKey]: value }
                } : q
            )
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        saveQuiz(formData);
        setQuizzes(getQuizzes());
        setIsAdding(false);
        setEditingId(null);
        setFormData(initialFormState);
    };

    const handleEdit = (quiz) => {
        setFormData(quiz);
        setEditingId(quiz.id);
        setIsAdding(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this quiz?')) {
            deleteQuiz(id);
            setQuizzes(getQuizzes());
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Quiz Management</h1>
                    <p className="text-gray-500 font-medium">Create and manage institutional assessments for your sections.</p>
                </div>
                {!isAdding && (
                    <button
                        onClick={() => setIsAdding(true)}
                        className="bg-primary hover:bg-blue-700 text-white px-6 py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-500/20 active:scale-95 border-none cursor-pointer"
                    >
                        <PlusCircle size={20} />
                        Create New Quiz
                    </button>
                )}
            </div>

            <AnimatePresence>
                {isAdding && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <form onSubmit={handleSubmit} className="bg-white border border-gray-100 rounded-[2.5rem] shadow-xl shadow-gray-200/50 overflow-hidden">
                            <div className="bg-gray-900 p-8 text-white flex justify-between items-center">
                                <div className="flex items-center gap-4">
                                    <div className="bg-primary p-3 rounded-2xl">
                                        <BrainCircuit size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold">{editingId ? 'Edit Quiz Structure' : 'New Quiz Configuration'}</h3>
                                        <p className="text-gray-400 text-sm">Define assessment parameters and questions.</p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsAdding(false);
                                        setEditingId(null);
                                        setFormData(initialFormState);
                                    }}
                                    className="p-2 hover:bg-white/10 rounded-full text-gray-400 transition-colors border-none bg-transparent cursor-pointer"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="p-8 lg:p-12 space-y-10">
                                {/* Basic Info Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                    <div className="flex flex-col gap-1.5 lg:col-span-2">
                                        <label className="auth-label">Quiz Title</label>
                                        <div className="auth-input-wrapper">
                                            <div className="auth-input-icon"><FileText size={18} /></div>
                                            <input
                                                type="text"
                                                placeholder="e.g., Mid-Term Assessment: Core React"
                                                className="auth-input font-semibold"
                                                value={formData.title}
                                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <label className="auth-label">Course</label>
                                        <div className="auth-input-wrapper">
                                            <div className="auth-input-icon"><Layout size={18} /></div>
                                            <select
                                                className="auth-input cursor-pointer font-semibold"
                                                value={formData.courseId}
                                                onChange={(e) => setFormData({ ...formData, courseId: Number(e.target.value) })}
                                            >
                                                {MOCK_COURSES.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <label className="auth-label">Assigned Section</label>
                                        <div className="auth-input-wrapper text-xs">
                                            <select
                                                className="auth-input cursor-pointer font-semibold"
                                                value={formData.section}
                                                onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                                            >
                                                {SECTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1.5 md:col-span-2 lg:col-span-1">
                                        <label className="auth-label">Duration (Minutes)</label>
                                        <div className="auth-input-wrapper">
                                            <div className="auth-input-icon"><Clock size={18} /></div>
                                            <input
                                                type="number"
                                                className="auth-input font-semibold"
                                                value={formData.duration}
                                                onChange={(e) => setFormData({ ...formData, duration: Number(e.target.value) })}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Question Builder */}
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                                        <h4 className="text-xl font-bold text-gray-900">Question Builder</h4>
                                        <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                            {formData.questions.length} Questions Added
                                        </span>
                                    </div>

                                    <div className="space-y-8">
                                        {formData.questions.map((q, index) => (
                                            <div key={q.id} className="p-6 md:p-8 bg-gray-50/50 rounded-3xl border border-gray-100 relative group animate-in slide-in-from-left-4 duration-300">
                                                <div className="absolute -left-3 top-8 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-lg">
                                                    {index + 1}
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={() => handleRemoveQuestion(q.id)}
                                                    className="absolute -right-2 -top-2 w-8 h-8 bg-rose-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110 border-none cursor-pointer"
                                                >
                                                    <Trash2 size={16} />
                                                </button>

                                                <div className="space-y-6">
                                                    <div className="flex flex-col gap-1.5">
                                                        <label className="auth-label">Question Text</label>
                                                        <textarea
                                                            className="w-full bg-white border border-gray-200 rounded-2xl py-4 px-5 outline-none focus:border-primary transition-colors font-medium text-gray-900 min-h-[100px] resize-none"
                                                            placeholder="Enter your question here..."
                                                            value={q.text}
                                                            onChange={(e) => handleQuestionChange(q.id, 'text', e.target.value)}
                                                            required
                                                        />
                                                    </div>

                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                        {['A', 'B', 'C', 'D'].map(opt => (
                                                            <div key={opt} className="flex flex-col gap-1.5">
                                                                <label className="auth-label">Option {opt}</label>
                                                                <div className="relative group/opt">
                                                                    <div className={`absolute left-0 top-0 bottom-0 w-12 flex items-center justify-center font-bold text-sm rounded-l-xl transition-colors ${q.correctAnswer === opt ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
                                                                        {opt}
                                                                    </div>
                                                                    <input
                                                                        type="text"
                                                                        className="w-full bg-white border border-gray-200 rounded-xl py-3.5 pl-16 pr-4 outline-none focus:border-primary transition-colors font-semibold text-gray-900"
                                                                        placeholder={`Enter value for Option ${opt}`}
                                                                        value={q.options[opt]}
                                                                        onChange={(e) => handleOptionChange(q.id, opt, e.target.value)}
                                                                        required
                                                                    />
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>

                                                    <div className="flex flex-col gap-1.5 w-fit">
                                                        <label className="auth-label">Correct Answer</label>
                                                        <div className="flex gap-2">
                                                            {['A', 'B', 'C', 'D'].map(opt => (
                                                                <button
                                                                    key={opt}
                                                                    type="button"
                                                                    onClick={() => handleQuestionChange(q.id, 'correctAnswer', opt)}
                                                                    className={`w-12 h-12 rounded-xl font-bold transition-all border-none cursor-pointer ${q.correctAnswer === opt
                                                                            ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 scale-110'
                                                                            : 'bg-white border border-gray-200 text-gray-400 hover:border-emerald-500/50 hover:text-emerald-500'
                                                                        }`}
                                                                >
                                                                    {opt}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleAddQuestion}
                                        className="w-full py-4 border-2 border-dashed border-gray-200 rounded-3xl text-gray-400 hover:text-primary hover:border-primary hover:bg-primary/5 transition-all font-bold flex items-center justify-center gap-2 bg-transparent cursor-pointer"
                                    >
                                        <Plus size={20} />
                                        Add Another Question
                                    </button>
                                </div>

                                <div className="border-t border-gray-100 pt-8 flex justify-end gap-4">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsAdding(false);
                                            setEditingId(null);
                                            setFormData(initialFormState);
                                        }}
                                        className="px-8 py-3.5 rounded-2xl font-bold text-gray-500 hover:bg-gray-100 transition-all border-none bg-transparent cursor-pointer"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="bg-primary hover:bg-blue-700 text-white px-10 py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-500/20 active:scale-95 border-none cursor-pointer"
                                    >
                                        <Save size={20} />
                                        {editingId ? 'Update Quiz' : 'Finalize & Save Quiz'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Quizzes List */}
            <div className="space-y-6">
                <div className="flex items-center gap-2 px-2">
                    <FileText className="text-primary" size={24} />
                    <h2 className="text-2xl font-bold text-gray-900">Deployed Quizzes</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {quizzes.length === 0 ? (
                        <div className="col-span-full bg-white border border-dashed border-gray-200 rounded-3xl p-12 text-center">
                            <div className="bg-gray-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-gray-300">
                                <AlertCircle size={32} />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-1">No quizzes created yet</h3>
                            <p className="text-gray-500 text-sm">Start building your assessment pool by clicking "Create New Quiz".</p>
                        </div>
                    ) : (
                        quizzes.map(quiz => (
                            <motion.div
                                layout
                                key={quiz.id}
                                className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-gray-200/50 transition-all group"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                        {MOCK_COURSES.find(c => c.id === quiz.courseId)?.title || 'Course'}
                                    </div>
                                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                                        <button
                                            onClick={() => handleEdit(quiz)}
                                            className="p-2 hover:bg-blue-50 text-blue-600 rounded-xl transition-colors border-none bg-transparent cursor-pointer"
                                        >
                                            <Save size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(quiz.id)}
                                            className="p-2 hover:bg-rose-50 text-rose-600 rounded-xl transition-colors border-none bg-transparent cursor-pointer"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>

                                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">{quiz.title}</h3>

                                <div className="space-y-3 pt-4 border-t border-gray-50">
                                    <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                                        <Layout size={16} />
                                        Section: <span className="text-gray-900 font-bold">{quiz.section}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                                        <Clock size={16} />
                                        Duration: <span className="text-gray-900 font-bold">{quiz.duration}m</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                                        <FileText size={16} />
                                        Questions: <span className="text-gray-900 font-bold">{quiz.questions.length}</span>
                                    </div>
                                </div>

                                <div className="mt-6 flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase tracking-widest bg-gray-50 px-4 py-2 rounded-xl">
                                    <span>Created: {quiz.createdAt}</span>
                                    <div className="flex items-center gap-1 text-emerald-500">
                                        <CheckCircle2 size={12} />
                                        Active
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default QuizCreator;
