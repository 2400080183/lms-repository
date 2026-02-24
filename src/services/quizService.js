const STORAGE_KEY = 'nova_lms_quizzes';

export const SECTIONS = ['CSE-A', 'CSE-B', 'IT-A', 'IT-B', 'ECE-A', 'ECE-B'];

export const getQuizzes = () => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
};

export const saveQuiz = (quiz) => {
    const quizzes = getQuizzes();
    const newQuiz = {
        ...quiz,
        id: quiz.id || Date.now(),
        createdAt: new Date().toLocaleDateString()
    };

    let updatedQuizzes;
    if (quiz.id) {
        updatedQuizzes = quizzes.map(q => q.id === quiz.id ? newQuiz : q);
    } else {
        updatedQuizzes = [newQuiz, ...quizzes];
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedQuizzes));
    return newQuiz;
};

export const deleteQuiz = (id) => {
    const quizzes = getQuizzes();
    const updatedQuizzes = quizzes.filter(q => q.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedQuizzes));
};
