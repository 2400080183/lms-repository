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
import { registerUser, COLLEGES, ROLES } from '../../services/authService';

const Register = () => {
    const [loading, setLoading] = useState(false);

    // Form States
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'student',
        college: COLLEGES[0]
    });

    // Captcha States
    const [captchaText, setCaptchaText] = useState('');
    const [captchaInput, setCaptchaInput] = useState('');
    const [captchaError, setCaptchaError] = useState(false);

    // Auth Status States
    const [status, setStatus] = useState({ type: '', message: '' });

    const navigate = useNavigate();

    const generateCaptcha = useCallback(() => {
        const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        let result = '';
        for (let i = 0; i < 6; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        setCaptchaText(result);
        setCaptchaInput('');
        setCaptchaError(false);
    }, []);

    useEffect(() => {
        generateCaptcha();
    }, [generateCaptcha]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: '', message: '' });

        if (captchaInput !== captchaText) {
            setCaptchaError(true);
            return;
        }

        setLoading(true);

        try {
            const result = await registerUser(formData);
            setStatus({ type: 'success', message: result.message });
            setLoading(false);

            setTimeout(() => {
                navigate(result.loginPath);
            }, 2000);
        } catch (error) {
            setLoading(false);
            setStatus({ type: 'error', message: error });
            generateCaptcha();
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="auth-page">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 blur-[120px] rounded-full pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="auth-card"
            >
                {/* Branding Side */}
                <div className="auth-branding">
                    <div className="auth-branding-bg" />
                    <Link to="/" className="flex items-center gap-2 no-underline text-gray-900 relative z-10">
                        <div className="bg-primary p-2 rounded-xl text-white">
                            <BookOpen size={24} />
                        </div>
                        <span className="text-2xl font-bold tracking-tight">NovaLMS</span>
                    </Link>

                    <div className="relative z-10">
                        <h2 className="text-4xl font-bold mb-6 leading-tight text-gray-900">
                            Create your <span className="gradient-text">Academic</span> account.
                        </h2>
                        <div className="space-y-4">
                            {[
                                "Access your college course portal",
                                "Collaborate with peers and faculty",
                                "Official certificate issuance"
                            ].map((text, i) => (
                                <div key={i} className="flex items-center gap-3 text-gray-600">
                                    <CheckCircle2 size={20} className="text-emerald-600" />
                                    <span className="font-medium">{text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative z-10 pt-10 border-t border-gray-100">
                        <p className="text-gray-500 text-sm">Join KL, VIT, or SRM University systems.</p>
                    </div>
                </div>

                {/* Form Side */}
                <div className="auth-form-side">
                    <div className="auth-header">
                        <h1 className="text-3xl font-bold mb-2 text-gray-900">Registration</h1>
                        <p className="text-gray-500">Join your institution's digital campus.</p>
                    </div>

                    {status.message && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`p-4 rounded-xl flex items-center gap-3 text-sm font-bold mb-6 ${status.type === 'success'
                                ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-600'
                                : 'bg-rose-500/10 border border-rose-500/20 text-rose-600'
                                }`}
                        >
                            {status.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                            {status.message}
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="auth-field-group">
                            <label className="auth-label">Full Name</label>
                            <div className="auth-input-wrapper">
                                <div className="auth-input-icon"><User size={20} /></div>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Jane Doe"
                                    className="auth-input"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="auth-field-group">
                                <label className="auth-label">Institution</label>
                                <div className="auth-input-wrapper">
                                    <div className="auth-input-icon"><School size={18} /></div>
                                    <select
                                        name="college"
                                        className="auth-input text-xs cursor-pointer"
                                        value={formData.college}
                                        onChange={handleChange}
                                    >
                                        {COLLEGES.map(c => <option key={c} value={c} className="bg-white text-gray-900">{c}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="auth-field-group">
                                <label className="auth-label">Account Role</label>
                                <div className="auth-input-wrapper">
                                    <div className="auth-input-icon"><ShieldCheck size={18} /></div>
                                    <select
                                        name="role"
                                        className="auth-input text-xs cursor-pointer"
                                        value={formData.role}
                                        onChange={handleChange}
                                    >
                                        {ROLES.map(r => (
                                            <option key={r} value={r} className="bg-white text-gray-900">
                                                {r.charAt(0).toUpperCase() + r.slice(1)}
                                            </option>
                                        ))}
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
                                    name="email"
                                    placeholder="jane@college.edu"
                                    className="auth-input"
                                    value={formData.email}
                                    onChange={handleChange}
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
                                    name="password"
                                    placeholder="••••••••"
                                    className="auth-input"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        {/* Captcha */}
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
                                <p className="text-rose-600 text-xs font-bold flex items-center gap-1 shake">
                                    <AlertCircle size={14} /> Incorrect code.
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary py-4 mt-2 flex items-center justify-center gap-3 relative overflow-hidden text-white no-underline font-bold"
                        >
                            <span className={loading ? 'opacity-0' : 'flex items-center gap-2'}>
                                Create Academic Account
                                <ArrowRight size={20} />
                            </span>
                            {loading && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                </div>
                            )}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-gray-500 text-sm">
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            className="text-primary font-bold hover:underline"
                        >
                            Sign in here
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Register;
