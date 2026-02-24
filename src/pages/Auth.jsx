import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Mail,
    Lock,
    User,
    ArrowRight,
    CheckCircle2,
    BookOpen,
    RefreshCw,
    ShieldCheck,
    AlertCircle,
    School
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser, COLLEGES } from '../services/authService';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);

    // Form States
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [college, setCollege] = useState(COLLEGES[0]);
    const [role, setRole] = useState('student');

    // Captcha States
    const [captchaText, setCaptchaText] = useState('');
    const [captchaInput, setCaptchaInput] = useState('');
    const [captchaError, setCaptchaError] = useState(false);

    // Auth Error State
    const [authError, setAuthError] = useState('');

    const navigate = useNavigate();

    const generateCaptcha = useCallback(() => {
        const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
        let result = '';
        for (let i = 0; i < 6; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        setCaptchaText(result);
        setCaptchaInput('');
        setCaptchaError(false);
        setAuthError('');
    }, []);

    useEffect(() => {
        generateCaptcha();
    }, [generateCaptcha, isLogin]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setAuthError('');

        if (captchaInput !== captchaText) {
            setCaptchaError(true);
            return;
        }

        setLoading(true);

        try {
            if (isLogin) {
                const result = await loginUser({ email, password, role, college });
                setLoading(false);
                navigate(result.redirectPath);
            } else {
                // Redirect to specialized registration
                navigate('/register');
            }
        } catch (error) {
            setLoading(false);
            setAuthError(error);
            generateCaptcha();
        }
    };

    return (
        <div className="auth-page">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="auth-card"
            >
                <div className="auth-branding">
                    <div className="auth-branding-bg" />
                    <Link to="/" className="flex items-center gap-2 no-underline text-slate-900 relative z-10">
                        <div className="bg-primary p-2 rounded-xl text-white">
                            <BookOpen size={24} />
                        </div>
                        <span className="text-2xl font-bold tracking-tight">NovaLMS</span>
                    </Link>

                    <div className="relative z-10">
                        <h2 className="text-4xl font-bold mb-6 leading-tight text-slate-900">
                            Start your journey with <span className="gradient-text">Academic</span> excellence.
                        </h2>
                        <div className="space-y-4">
                            {[
                                "Access to premium institution courses",
                                "Certificates of completion",
                                "Learn from industry experts"
                            ].map((text, i) => (
                                <div key={i} className="flex items-center gap-3 text-slate-600">
                                    <CheckCircle2 size={20} className="text-emerald-600" />
                                    <span className="font-medium">{text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="auth-form-side">
                    <div className="auth-header">
                        <h1 className="text-3xl font-bold mb-3 text-slate-900">
                            {isLogin ? 'Welcome Back' : 'Create Account'}
                        </h1>
                        <p className="text-slate-500">
                            Professional learning platform. Please select your institution.
                        </p>
                    </div>

                    {authError && (
                        <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl flex items-center gap-3 text-rose-600 text-sm font-bold mb-6">
                            <AlertCircle size={18} />
                            {authError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="auth-field-group">
                                <label className="auth-label">College</label>
                                <div className="auth-input-wrapper">
                                    <div className="auth-input-icon"><School size={18} /></div>
                                    <select
                                        className="auth-input text-xs cursor-pointer"
                                        value={college}
                                        onChange={(e) => setCollege(e.target.value)}
                                    >
                                        {COLLEGES.map(c => <option key={c} value={c} className="bg-white text-slate-900">{c}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="auth-field-group">
                                <label className="auth-label">Role</label>
                                <div className="auth-input-wrapper">
                                    <div className="auth-input-icon"><ShieldCheck size={18} /></div>
                                    <select
                                        className="auth-input text-xs cursor-pointer"
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                    >
                                        <option value="student" className="bg-white text-slate-900">Student</option>
                                        <option value="instructor" className="bg-white text-slate-900">Instructor</option>
                                        <option value="admin" className="bg-white text-slate-900">Admin</option>
                                        <option value="creator" className="bg-white text-slate-900">Creator</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="auth-field-group">
                            <label className="auth-label">Email Address</label>
                            <div className="auth-input-wrapper">
                                <div className="auth-input-icon"><Mail size={20} /></div>
                                <input
                                    type="email"
                                    placeholder="hello@college.edu"
                                    className="auth-input"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="auth-field-group">
                            <label className="auth-label">Password</label>
                            <div className="auth-input-wrapper">
                                <div className="auth-input-icon"><Lock size={20} /></div>
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    className="auth-input"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="auth-captcha-container">
                            <label className="auth-label">Verification</label>
                            <div className="auth-captcha-display">
                                <div className="auth-captcha-box">{captchaText}</div>
                                <button type="button" onClick={generateCaptcha} className="auth-refresh-btn">
                                    <RefreshCw size={20} />
                                </button>
                            </div>
                            <div className="auth-input-wrapper">
                                <div className="auth-input-icon"><ShieldCheck size={20} /></div>
                                <input
                                    type="text"
                                    value={captchaInput}
                                    onChange={(e) => {
                                        setCaptchaInput(e.target.value);
                                        setCaptchaError(false);
                                    }}
                                    placeholder="Type Captcha"
                                    className="auth-input"
                                    required
                                />
                            </div>
                            {captchaError && (
                                <p className="text-rose-600 text-xs font-bold flex items-center gap-1 shake">
                                    <AlertCircle size={14} /> Incorrect CAPTCHA.
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary py-4 mt-4 flex items-center justify-center gap-3 relative overflow-hidden text-white no-underline font-bold"
                        >
                            <span className={loading ? 'opacity-0' : 'flex items-center gap-2'}>
                                {isLogin ? 'Sign In' : 'Create Account'}
                                <ArrowRight size={20} />
                            </span>
                            {loading && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                </div>
                            )}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-slate-500 text-sm">
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <Link
                            to="/register"
                            className="text-primary font-bold hover:underline"
                        >
                            {isLogin ? 'Register Now' : 'Sign in here'}
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Auth;
