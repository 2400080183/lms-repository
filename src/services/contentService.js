const STORAGE_KEY = 'lms_published_content';

// Mock courses for selection
export const MOCK_COURSES = [
    { id: 1, title: 'Advanced React Patterns' },
    { id: 2, title: 'UX Design Systems' },
    { id: 3, title: 'Node.js Backend Architecture' },
];

export const getContent = () => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
};

export const addContent = (content) => {
    const current = getContent();
    const newItem = {
        ...content,
        id: Date.now(),
        publishDate: new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        })
    };
    const updated = [newItem, ...current];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return newItem;
};

export const deleteContent = (id) => {
    const current = getContent();
    const updated = current.filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
};

export const updateContent = (id, updatedData) => {
    const current = getContent();
    const updated = current.map(item =>
        item.id === id ? { ...item, ...updatedData } : item
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
};
