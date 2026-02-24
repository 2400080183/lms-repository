import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Mail,
    Lock,
    School,
    ArrowRight,
    BookOpen,
    RefreshCw,
    ShieldCheck,
    AlertCircle,
    CheckCircle2
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser, COLLEGES } from '../../services/authService';

const collegeDomains = {
    "KL University": "kluniversity.in",
    "SRM University": "srm.edu",
    "VIT University": "vit.edu"
};

const Login = () => {
    const [loading, setLoading] = useState(false);
    const [selectedCollege, setSelectedCollege] = useState(COLLEGES[0]);
    const [domain, setDomain] = useState(collegeDomains[COLLEGES[0]]);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student');
    const [captchaText, setCaptchaText] = useState('');
    const [captchaInput, setCaptchaInput] = useState('');
    const [captchaError, setCaptchaError] = useState(false);
    const [authError, setAuthError] = useState('');
    const [emailWarning, setEmailWarning] = useState('');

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

    useEffect(() => {
        const newDomain = collegeDomains[selectedCollege] || "";
        setDomain(newDomain);
    }, [selectedCollege]);

    useEffect(() => {
        if (email && domain && !email.toLowerCase().endsWith(`@${domain}`)) {
            setEmailWarning(`Warning: Please use your ${domain} email ID`);
        } else {
            setEmailWarning('');
        }
    }, [email, domain]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setAuthError('');

        if (captchaInput !== captchaText) {
            setCaptchaError(true);
            return;
        }

        setLoading(true);

        try {
            const result = await loginUser({ email, password, role, college: selectedCollege });
            setLoading(false);
            navigate(result.redirectPath);
        } catch (error) {
            setLoading(false);
            setAuthError(error);
            generateCaptcha();
        }
    };

    return (
        <div className="auth-page min-h-screen flex items-center justify-center relative overflow-hidden bg-gray-50">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="auth-card max-w-5xl w-full mx-4 bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[600px] border border-gray-100"
            >
                {/* Visual Side */}
                <div className="md:w-1/2 bg-gray-900 p-12 text-white flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute inset-0 bg-primary/20 opacity-50" />
                    <div className="relative z-10">
                        <Link to="/" className="flex items-center gap-2 no-underline text-white mb-12">
                            <div className="bg-primary p-2 rounded-xl">
                                <BookOpen size={24} />
                            </div>
                            <span className="text-2xl font-bold tracking-tight">NovaLMS</span>
                        </Link>

                        <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                            Institutional <br />
                            <span className="text-primary">Academic</span> Portal.
                        </h2>

                        <div className="space-y-6">
                            {[
                                "Single Sign-On (SSO) integration",
                                "Verified institutional access",
                                "Secure learning environment"
                            ].map((text, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="bg-primary/20 p-1 rounded-full">
                                        <CheckCircle2 size={18} className="text-primary" />
                                    </div>
                                    <span className="font-medium text-gray-300">{text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative z-10 pt-8 border-t border-white/10">
                        <p className="text-gray-400 text-sm font-medium">
                            Providing quality education to 50k+ students across premium universities.
                        </p>
                    </div>
                </div>

                {/* Form Side */}
                <div className="md:w-1/2 p-8 lg:p-12 bg-white flex flex-col justify-center overflow-y-auto">
                    <div className="max-w-md mx-auto w-full">
                        <div className="mb-8 text-center md:text-left">
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">Member Login</h1>
                            <p className="text-gray-500 font-medium">Select your institution to proceed.</p>
                        </div>

                        {authError && (
                            <div className="bg-rose-50 border-l-4 border-rose-500 p-4 rounded-xl flex items-center gap-3 text-rose-600 text-sm font-bold mb-6">
                                <AlertCircle size={18} />
                                {authError}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            {/* College Field */}
                            <div className="flex flex-col gap-1.5 w-full">
                                <label className="auth-label">Select College</label>
                                <div className="auth-input-wrapper">
                                    <div className="auth-input-icon"><School size={18} /></div>
                                    <select
                                        className="auth-input cursor-pointer font-semibold"
                                        value={selectedCollege}
                                        onChange={(e) => setSelectedCollege(e.target.value)}
                                    >
                                        {COLLEGES.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                            </div>

                            {/* Role Field */}
                            <div className="flex flex-col gap-1.5 w-full">
                                <label className="auth-label">Login As</label>
                                <div className="auth-input-wrapper">
                                    <div className="auth-input-icon"><ShieldCheck size={18} /></div>
                                    <select
                                        className="auth-input cursor-pointer font-semibold"
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                    >
                                        <option value="student">Student</option>
                                        <option value="instructor">Instructor</option>
                                        <option value="admin">Administrator</option>
                                        <option value="creator">Content Creator</option>
                                    </select>
                                </div>
                            </div>

                            {/* Email Field */}
                            <div className="flex flex-col gap-1.5 w-full">
                                <label className="auth-label">Email ID</label>
                                <div className="auth-input-wrapper">
                                    <div className="auth-input-icon"><Mail size={18} /></div>
                                    <input
                                        type="email"
                                        placeholder={`yourname@${domain}`}
                                        className="auth-input font-semibold"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="flex flex-col mt-0.5">
                                    <p className="text-[11px] text-gray-500 font-bold uppercase tracking-wider text-left pl-1">
                                        Use your <span className="text-primary">{domain}</span> email ID
                                    </p>
                                    {emailWarning && (
                                        <p className="text-[11px] text-rose-500 font-extrabold animate-pulse text-left pl-1 mt-0.5">
                                            {emailWarning}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Password Field */}
                            <div className="flex flex-col gap-1.5 w-full">
                                <div className="flex justify-between items-center">
                                    <label className="auth-label">Secure Password</label>
                                    <Link to="/forgot-password" className="text-[10px] text-primary font-bold hover:underline no-underline uppercase tracking-wider">Forgot?</Link>
                                </div>
                                <div className="auth-input-wrapper">
                                    <div className="auth-input-icon"><Lock size={18} /></div>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        className="auth-input font-semibold"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Captcha Section */}
                            <div className="flex flex-col gap-2 w-full mt-2">
                                <label className="auth-label">Human Verification</label>
                                <div className="flex items-center gap-3">
                                    <div className="flex-1 bg-gray-900 border border-gray-800 text-primary font-mono text-2xl tracking-[0.4em] h-14 rounded-xl shadow-inner select-none italic flex items-center justify-center relative overflow-hidden">
                                        <div className="absolute inset-0 opacity-10 pointer-events-none select-none flex items-center justify-center text-4xl font-black">
                                            XXXXXX
                                        </div>
                                        <span className="relative z-10 drop-shadow-lg">{captchaText}</span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={generateCaptcha}
                                        className="auth-refresh-btn h-14 w-14 flex items-center justify-center"
                                        title="Refresh Captcha"
                                    >
                                        <RefreshCw size={20} />
                                    </button>
                                </div>
                                <div className="auth-input-wrapper">
                                    <div className="auth-input-icon"><ShieldCheck size={18} /></div>
                                    <input
                                        type="text"
                                        value={captchaInput}
                                        onChange={(e) => {
                                            setCaptchaInput(e.target.value);
                                            setCaptchaError(false);
                                        }}
                                        placeholder="Enter characters above"
                                        className="auth-input font-semibold uppercase tracking-widest"
                                        required
                                    />
                                </div>
                                {captchaError && (
                                    <p className="text-rose-600 text-[11px] font-bold mt-1 uppercase tracking-wider flex items-center gap-1 text-left pl-1">
                                        <AlertCircle size={12} /> Incorrect Verification Code
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full bg-primary py-4 rounded-xl flex items-center justify-center gap-3 relative overflow-hidden text-white font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-[0.98] border-none cursor-pointer mt-4 ${loading ? 'opacity-80' : ''}`}
                            >
                                {!loading ? (
                                    <>
                                        <span className="uppercase tracking-widest text-sm">Sign in to Portal</span>
                                        <ArrowRight size={20} />
                                    </>
                                ) : (
                                    <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                )}
                            </button>
                        </form>

                        <div className="mt-8 pt-8 border-t border-gray-100 text-center">
                            <p className="text-gray-500 text-xs font-semibold">
                                First time using NovaLMS?
                                <Link to="/register" className="text-primary font-bold ml-2 hover:underline">
                                    Request Academic Access
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>


            </motion.div>
        </div>
    );
};

export default Login;
