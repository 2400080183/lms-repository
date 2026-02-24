import React, { useState, useEffect } from 'react';
import { FileText, CheckCircle, XCircle, Search, MessageSquare, Edit3 } from 'lucide-react';
import { getAssignments, gradeAssignment } from '../../services/assignmentService';

const Assignments = () => {
    const [assignments, setAssignments] = useState([]);
    const [activeAssignment, setActiveAssignment] = useState(null);
    const [score, setScore] = useState("");
    const [feedback, setFeedback] = useState("");

    useEffect(() => {
        loadAssignments();
    }, []);

    const loadAssignments = () => {
        // Sort to show pending (submitted/revision) at the top
        const allAssignments = getAssignments().sort((a, b) => {
            if (a.status === 'submitted' && b.status !== 'submitted') return -1;
            if (a.status !== 'submitted' && b.status === 'submitted') return 1;
            return 0;
        });
        setAssignments(allAssignments);
    };

    const handleSelect = (assignment) => {
        setActiveAssignment(assignment);
        setScore(assignment.grade || "");
        setFeedback(assignment.feedback || "");
    };

    const handleGrade = (e, statusOverride) => {
        e.preventDefault();
        if (!activeAssignment) return;

        const updatedStatus = statusOverride || 'graded';

        gradeAssignment(activeAssignment.id, {
            grade: score ? Number(score) : null,
            feedback,
            status: updatedStatus
        });

        setActiveAssignment(null);
        setScore("");
        setFeedback("");
        loadAssignments();
    };

    return (
        <div className="space-y-8 h-full flex flex-col">
            <header className="mb-2">
                <h1 className="text-3xl font-bold mb-2 text-gray-900">Assignments & Evaluation</h1>
                <p className="text-gray-500 font-medium">Review and grade student submissions.</p>
            </header>

            <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0 h-full">
                {/* Left Side: Submission Queue */}
                <div className="w-full lg:w-1/2 flex flex-col bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden h-full min-h-[500px]">
                    <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
                        <h2 className="text-lg font-bold text-gray-900">Submission Queue</h2>
                        <span className="bg-blue-100 text-blue-700 font-bold text-xs px-2 py-1 rounded-full border border-blue-200">
                            {assignments.filter(a => a.status === 'submitted').length} Pending
                        </span>
                    </div>

                    <div className="overflow-y-auto flex-1 p-4 space-y-3">
                        {assignments.length > 0 ? (
                            assignments.map((assignment) => {
                                const isPending = assignment.status === 'submitted';
                                const isActive = activeAssignment?.id === assignment.id;

                                return (
                                    <button
                                        key={assignment.id}
                                        onClick={() => handleSelect(assignment)}
                                        className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer bg-white flex flex-col gap-2 ${isActive
                                                ? 'border-primary ring-1 ring-primary shadow-sm bg-blue-50/30'
                                                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                                            }`}
                                    >
                                        <div className="flex justify-between items-start w-full">
                                            <span className="font-bold text-gray-900">{assignment.studentName}</span>
                                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${isPending ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                                                    'bg-emerald-50 text-emerald-600 border border-emerald-100'
                                                }`}>
                                                {assignment.status}
                                            </span>
                                        </div>
                                        <div className="text-sm font-medium text-gray-700">{assignment.assignmentTitle}</div>
                                        <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-1">
                                            <FileText size={12} /> {assignment.fileName}
                                        </div>
                                    </button>
                                );
                            })
                        ) : (
                            <div className="text-center py-12 text-gray-500 font-medium">No submissions to review.</div>
                        )}
                    </div>
                </div>

                {/* Right Side: Grading Panel */}
                <div className="w-full lg:w-1/2 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden h-full min-h-[500px] flex flex-col">
                    <div className="p-4 border-b border-gray-100 bg-gray-50">
                        <h2 className="text-lg font-bold text-gray-900">Correction Panel</h2>
                    </div>

                    <div className="flex-1 overflow-y-auto bg-white p-6">
                        {activeAssignment ? (
                            <div className="space-y-6">
                                {/* Submission Details */}
                                <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                                    <div className="flex justify-between items-start mb-4 border-b border-gray-200 pb-4">
                                        <div>
                                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Student</h3>
                                            <p className="font-bold text-gray-900 text-lg">{activeAssignment.studentName}</p>
                                        </div>
                                        <div className="text-right">
                                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Assignment</h3>
                                            <p className="font-medium text-gray-700">{activeAssignment.assignmentTitle}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-primary font-medium bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100 w-max">
                                            <FileText size={16} />
                                            <span className="text-sm">{activeAssignment.fileName}</span>
                                        </div>
                                        <button className="text-sm font-bold text-blue-600 hover:text-blue-800 bg-transparent border-none cursor-pointer flex items-center gap-1">
                                            <Search size={14} /> View File
                                        </button>
                                    </div>
                                </div>

                                {/* Evaluation Form */}
                                <form onSubmit={(e) => handleGrade(e, 'graded')} className="space-y-5 border-t border-gray-100 pt-6">
                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2">
                                            <Edit3 size={16} /> Grade / Score
                                        </label>
                                        <div className="flex items-center gap-3">
                                            <input
                                                type="number"
                                                min="0"
                                                max="100"
                                                required
                                                value={score}
                                                onChange={(e) => setScore(e.target.value)}
                                                placeholder="0-100"
                                                className="w-32 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-900 font-bold text-lg text-center"
                                            />
                                            <span className="text-gray-500 font-medium">/ 100 PTS</span>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2">
                                            <MessageSquare size={16} /> Instructor Feedback
                                        </label>
                                        <textarea
                                            required
                                            value={feedback}
                                            onChange={(e) => setFeedback(e.target.value)}
                                            rows="5"
                                            placeholder="Write constructive feedback for the student..."
                                            className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-900 resize-none"
                                        />
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                                        <button
                                            type="submit"
                                            className="flex-1 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold transition-colors border-none shadow-sm flex justify-center items-center gap-2 cursor-pointer"
                                        >
                                            <CheckCircle size={18} /> Approve & Grade
                                        </button>
                                        <button
                                            type="button"
                                            onClick={(e) => handleGrade(e, 'revision')}
                                            className="flex-1 py-3.5 bg-white border border-rose-200 hover:bg-rose-50 text-rose-600 rounded-xl font-bold transition-colors shadow-sm flex justify-center items-center gap-2 cursor-pointer"
                                        >
                                            <XCircle size={18} /> Request Revision
                                        </button>
                                    </div>
                                </form>
                            </div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-center text-gray-500 py-16">
                                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 border border-gray-100">
                                    <FileText size={24} className="text-gray-400" />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-1">Select a Submission</h3>
                                <p className="text-sm font-medium">Choose from the queue to start grading.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Assignments;
