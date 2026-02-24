export const courseVideos = {
    "react-course": [
        { id: 1, title: "React Introduction", duration: "12:45", videoUrl: "https://www.youtube.com/embed/Ke90Tje7VS0" },
        { id: 2, title: "React Components", duration: "18:20", videoUrl: "https://www.youtube.com/embed/bMknfKXIFA8" },
        { id: 3, title: "State and Props Deep Dive", duration: "25:10", videoUrl: "https://www.youtube.com/embed/O6P86uwfdR0" }
    ],
    "uiux-course": [
        { id: 1, title: "UI Design Basics", duration: "08:30", videoUrl: "https://www.youtube.com/embed/c9Wg6Cb_YlU" },
        { id: 2, title: "UX Principles", duration: "22:15", videoUrl: "https://www.youtube.com/embed/Ovj4hFxko7c" }
    ],
    "datascience-course": [
        { id: 1, title: "Data Science Intro", duration: "14:15", videoUrl: "https://www.youtube.com/embed/ua-CiDNNj30" },
        { id: 2, title: "Machine Learning Basics", duration: "32:00", videoUrl: "https://www.youtube.com/embed/GwIo3gDZCVQ" }
    ]
};

export const getCourseMedia = (courseId) => {
    // Generic fallback if specific ID doesn't exist
    const defaultLessons = [
        { id: 1, title: 'Welcome to the Course', duration: '05:00', videoUrl: 'https://www.youtube.com/embed/bMknfKXIFA8' },
        { id: 2, title: 'Course Fundamentals', duration: '15:30', videoUrl: 'https://www.youtube.com/embed/c2IlCSiqAhA' }
    ];

    return courseVideos[courseId] || defaultLessons;
};
