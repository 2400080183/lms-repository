import React, { useState, useEffect } from 'react';
import { UploadCloud, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { getAssignments, submitAssignment } from '../../services/assignmentService';

const Assignments = () => {
    const [assignments, setAssignments] = useState([]);
    const [selectedAssignment, setSelectedAssignment] = useState("");
    const [file, setFile] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [notification, setNotification] = useState("");

    // Current user context
    const currentUser = "Student User";

    // Mock upcoming assignments
    const availableAssignments = [
        "React Component Patterns",
        "UI/UX Case Study",
        "Data Architecture Document",
        "Advanced CSS Layouts",
        "Node API Development"
    ];

    useEffect(() => {
        loadMyAssignments();
    }, []);

    const loadMyAssignments = () => {
        // Filter assignments by the current user to display their submissions
        const allAssignments = getAssignments();
        setAssignments(allAssignments.filter(a => a.studentName === currentUser));
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!selectedAssignment || !file) return;

        setIsSubmitting(true);

        // Simulate network delay
        setTimeout(() => {
            submitAssignment({
                studentName: currentUser,
                assignmentTitle: selectedAssignment,
                fileName: file.name
            });

            // Reset form
            setFile(null);
            setSelectedAssignment("");
            setIsSubmitting(false);

            // Show notification and reload list
            setNotification("Assignment submitted successfully!");
            loadMyAssignments();

            setTimeout(() => setNotification(""), 3000);
        }, 1000);
    };

    return (
        <div className="space-y-8">
            <header className="mb-8 flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold mb-2 text-gray-900">My Assignments</h1>
                    <p className="text-gray-500 font-medium">Upload completed coursework and track your grades.</p>
                </div>
            </header>

            {notification && (
                <div className="bg-emerald-50 text-emerald-600 px-6 py-4 rounded-xl border border-emerald-100 font-bold flex items-center gap-3 shadow-sm">
                    <CheckCircle size={20} />
                    {notification}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Submit New Assignment Form */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sticky top-28">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Submit Assignment</h2>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Select Assignment</label>
                                <select
                                    required
                                    value={selectedAssignment}
                                    onChange={(e) => setSelectedAssignment(e.target.value)}
                                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-900 bg-white"
                                >
                                    <option value="" disabled>Choose an assignment...</option>
                                    {availableAssignments.map(a => (
                                        <option key={a} value={a}>{a}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Upload File</label>
                                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-primary hover:bg-blue-50/50 transition-colors cursor-pointer relative bg-gray-50">
                                    <input
                                        type="file"
                                        required
                                        onChange={handleFileChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        accept=".pdf,.doc,.docx,.zip"
                                    />
                                    <UploadCloud size={32} className={`mx-auto mb-3 ${file ? 'text-primary' : 'text-gray-400'}`} />
                                    <p className="font-bold text-gray-700 text-sm mb-1">
                                        {file ? file.name : "Click to browse or drag file here"}
                                    </p>
                                    <p className="text-xs text-gray-500 font-medium">PDF, DOCX, ZIP up to 50MB</p>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting || !selectedAssignment || !file}
                                className="w-full py-4 bg-primary text-white rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed border-none shadow-md flex justify-center items-center gap-2 cursor-pointer"
                            >
                                {isSubmitting ? 'Uploading...' : 'Submit Assignment'}
                                {!isSubmitting && <CheckCircle size={18} />}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Submission History */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full">
                        <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                            <h2 className="text-xl font-bold text-gray-900">Submission History</h2>
                        </div>

                        <div className="p-6 flex-1 space-y-4">
                            {assignments.length > 0 ? (
                                assignments.map(a => (
                                    <div key={a.id} className="bg-white border text-left p-4 rounded-2xl border-gray-100 hover:border-gray-200 transition-colors shadow-sm w-full">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="font-bold text-gray-900 text-lg">{a.assignmentTitle}</h3>
                                                <div className="flex items-center gap-2 text-sm text-gray-500 mt-1 font-medium">
                                                    <FileText size={14} />
                                                    {a.fileName}
                                                </div>
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${a.status === 'graded' || a.status === 'approved' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                                                    a.status === 'revision' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                                                        'bg-blue-50 text-blue-600 border border-blue-100'
                                                }`}>
                                                {a.status}
                                            </span>
                                        </div>

                                        {(a.status === 'graded' || a.status === 'approved' || a.status === 'revision') && (
                                            <div className={`mt-4 p-4 rounded-xl border ${a.status === 'revision' ? 'bg-amber-50/50 border-amber-100' : 'bg-gray-50 border-gray-100'}`}>
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="text-sm font-bold text-gray-700">Instructor Feedback</span>
                                                    {a.grade !== null && (
                                                        <span className="font-black text-lg text-gray-900">Score: {a.grade}/100</span>
                                                    )}
                                                </div>
                                                <p className="text-sm text-gray-600 leading-relaxed italic border-l-2 border-gray-300 pl-3">"{a.feedback || 'No feedback provided yet.'}"</p>
                                            </div>
                                        )}
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-16">
                                    <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <AlertCircle size={32} className="text-gray-400" />
                                    </div>
                                    <p className="text-gray-500 font-medium text-lg">No assignments submitted yet.</p>
                                    <p className="text-gray-400 mt-1">Your uploaded assignments will appear here.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Assignments;
