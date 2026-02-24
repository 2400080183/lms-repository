import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Mail,
    Lock,
    User,
    ArrowRight,
    BookOpen,
    RefreshCw,
    ShieldCheck,
    AlertCircle,
    Server,
    Layout,
    School
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser, COLLEGES } from '../../services/authService';

const AdminLogin = () => {
    const [loading, setLoading] = useState(false);

    // Form States
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [college, setCollege] = useState(COLLEGES[0]);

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
    }, [generateCaptcha]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setAuthError('');

        if (captchaInput !== captchaText) {
            setCaptchaError(true);
            return;
        }

        setLoading(true);

        try {
            const result = await loginUser({ email, password, role: 'admin', college });
            setLoading(false);
            navigate(result.redirectPath);
        } catch (error) {
            setLoading(false);
            setAuthError(error);
            generateCaptcha();
        }
    };

    return (
        <div className="auth-page">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="auth-card"
            >
                <div className="auth-branding">
                    <div className="auth-branding-bg" />
                    <Link to="/" className="flex items-center gap-2 no-underline text-white relative z-10">
                        <div className="bg-primary p-2 rounded-xl">
                            <BookOpen size={24} />
                        </div>
                        <span className="text-2xl font-bold tracking-tight">NovaLMS</span>
                    </Link>

                    <div className="relative z-10">
                        <div className="flex items-center gap-2 text-indigo-400 font-bold uppercase tracking-widest text-xs mb-4">
                            <ShieldCheck size={16} /> Restricted Area
                        </div>
                        <h2 className="text-4xl font-bold mb-6 leading-tight">
                            Platform <span className="gradient-text">Administration</span> Console.
                        </h2>
                        <div className="space-y-4">
                            {[
                                "Full system oversight",
                                "User and role management",
                                "Platform-wide analytics"
                            ].map((text, i) => (
                                <div key={i} className="flex items-center gap-3 text-slate-300">
                                    <Server size={20} className="text-indigo-500" />
                                    <span className="font-medium">{text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative z-10 pt-10 border-t border-white/10">
                        <p className="text-slate-400 text-sm">Enterprise System Security Protocol</p>
                    </div>
                </div>

                <div className="auth-form-side">
                    <div className="auth-header">
                        <h1 className="text-3xl font-bold mb-3">Admin Login</h1>
                        <p className="text-slate-400">
                            Secure campus administration gateway.
                        </p>
                    </div>

                    {authError && (
                        <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl flex items-center gap-3 text-rose-500 text-sm font-bold mb-6">
                            <AlertCircle size={18} />
                            {authError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="auth-field-group">
                            <label className="auth-label">Campus/College</label>
                            <div className="auth-input-wrapper">
                                <div className="auth-input-icon"><School size={20} /></div>
                                <select
                                    className="auth-input cursor-pointer"
                                    value={college}
                                    onChange={(e) => setCollege(e.target.value)}
                                >
                                    {COLLEGES.map(c => <option key={c} value={c} className="bg-slate-900">{c}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="auth-field-group">
                            <label className="auth-label">Admin Email</label>
                            <div className="auth-input-wrapper">
                                <div className="auth-input-icon"><Mail size={20} /></div>
                                <input
                                    type="email"
                                    placeholder="admin@college.edu"
                                    className="auth-input"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="auth-field-group">
                            <div className="flex justify-between items-center">
                                <label className="auth-label">Secure Password</label>
                            </div>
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
                            <label className="auth-label">Security Check</label>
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
                                    placeholder="Enter Code"
                                    className="auth-input"
                                    required
                                />
                            </div>
                            {captchaError && (
                                <p className="text-rose-500 text-xs font-bold flex items-center gap-1 shake">
                                    <AlertCircle size={14} /> Incorrect code.
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary py-4 mt-4 flex items-center justify-center gap-3 relative overflow-hidden text-white no-underline font-bold"
                        >
                            <span className={loading ? 'opacity-0' : 'flex items-center gap-2'}>
                                Authenticate Admin
                                <ShieldCheck size={20} />
                            </span>
                            {loading && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-6 h-6 border-2 border-indigo-600 border-t-white rounded-full animate-spin" />
                                </div>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-white/5 text-center space-y-4">
                        <Link to="/register" className="block text-indigo-400 font-bold hover:underline no-underline text-sm">
                            New Administrator Registration
                        </Link>
                        <Link to="/login" className="block text-slate-500 text-sm hover:text-white transition-colors no-underline">
                            Return to General Login
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default AdminLogin;
