// In-memory mock database that persists across route changes in Vite (until full page reload)
let assignments = [
    {
        id: 1,
        studentName: "John Doe",
        assignmentTitle: "React Component Patterns",
        fileName: "john_doe_patterns.pdf",
        status: "submitted",
        grade: null,
        feedback: ""
    },
    {
        id: 2,
        studentName: "Emily Chen",
        assignmentTitle: "UI/UX Case Study",
        fileName: "emily_chen_casestudy.pdf",
        status: "submitted",
        grade: null,
        feedback: ""
    },
    {
        id: 3,
        studentName: "Michael Smith",
        assignmentTitle: "Data Architecture Document",
        fileName: "architecture_msmith.docx",
        status: "graded",
        grade: 95,
        feedback: "Excellent work on the system design part!"
    }
];

export const getAssignments = () => {
    return [...assignments];
};

export const submitAssignment = (assignmentData) => {
    const newAssignment = {
        id: Date.now(),
        ...assignmentData,
        status: "submitted",
        grade: null,
        feedback: ""
    };
    assignments = [newAssignment, ...assignments];
    return newAssignment;
};

export const gradeAssignment = (id, gradeData) => {
    assignments = assignments.map(a =>
        a.id === id
            ? { ...a, status: gradeData.status || "graded", grade: gradeData.grade, feedback: gradeData.feedback }
            : a
    );
};
