// Initialize Mock User Database from memory (for session-only persistence in this task)
let MOCK_USERS = [
    // KL University
    { email: "student@kl.edu", password: "1234", role: "student", college: "KL University" },
    { email: "instructor@kl.edu", password: "1234", role: "instructor", college: "KL University" },
    { email: "admin@kl.edu", password: "1234", role: "admin", college: "KL University" },
    { email: "creator@kl.edu", password: "1234", role: "creator", college: "KL University" },

    // VIT University
    { email: "student@vit.edu", password: "1234", role: "student", college: "VIT University" },
    { email: "instructor@vit.edu", password: "1234", role: "instructor", college: "VIT University" },
    { email: "admin@vit.edu", password: "1234", role: "admin", college: "VIT University" },
    { email: "creator@vit.edu", password: "1234", role: "creator", college: "VIT University" },

    // SRM University
    { email: "student@srm.edu", password: "1234", role: "student", college: "SRM University" },
    { email: "instructor@srm.edu", password: "1234", role: "instructor", college: "SRM University" },
    { email: "admin@srm.edu", password: "1234", role: "admin", college: "SRM University" },
    { email: "creator@srm.edu", password: "1234", role: "creator", college: "SRM University" },
];

export const COLLEGES = ["KL University", "VIT University", "SRM University"];
export const ROLES = ["student", "instructor", "admin", "creator"];

/**
 * Validates user credentials against the mock database.
 */
export const loginUser = async ({ email, password, role, college }) => {
    // Simulate API delay
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const user = MOCK_USERS.find(
                (u) =>
                    u.email.toLowerCase() === email.toLowerCase() &&
                    u.password === password &&
                    u.role === role &&
                    u.college === college
            );

            if (user) {
                resolve({
                    success: true,
                    user: {
                        email: user.email,
                        role: user.role,
                        college: user.college
                    },
                    redirectPath: `/${user.role}`
                });
            } else {
                reject("Invalid credentials. Please verify your email, password, and selected college.");
            }
        }, 1200);
    });
};

/**
 * Registers a new user in the mock database.
 */
export const registerUser = async (userData) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const { email, role } = userData;

            // Check for duplicate email
            const exists = MOCK_USERS.some(u => u.email.toLowerCase() === email.toLowerCase());

            if (exists) {
                reject("An account with this email already exists.");
                return;
            }

            // In a real app, we would push to DB. Here we push to memory.
            MOCK_USERS.push(userData);

            resolve({
                success: true,
                message: "Registration successful! Redirecting to login...",
                loginPath: `/login/${role}`
            });
        }, 1500);
    });
};
