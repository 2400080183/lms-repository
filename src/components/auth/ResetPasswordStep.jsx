import React, { useState } from 'react';
import { Lock, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

const ResetPasswordStep = ({ onReset }) => {
    const [code, setCode] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password === confirmPassword && code.length === 6) {
            onReset();
        }
    };

    return (
        <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Verify & Reset</h2>
                <p className="text-gray-500 text-sm font-medium">Please enter the 6-digit code sent to your email.</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {/* Verification Code */}
                <div className="flex flex-col gap-1.5 w-full">
                    <label className="auth-label">Verification Code</label>
                    <div className="auth-input-wrapper">
                        <div className="auth-input-icon"><ShieldCheck size={18} /></div>
                        <input
                            type="text"
                            placeholder="000000"
                            maxLength={6}
                            className="auth-input font-semibold tracking-[0.5em] text-center"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            required
                        />
                    </div>
                </div>

                {/* New Password */}
                <div className="flex flex-col gap-1.5 w-full">
                    <label className="auth-label">New Password</label>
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

                {/* Confirm Password */}
                <div className="flex flex-col gap-1.5 w-full">
                    <label className="auth-label">Confirm Password</label>
                    <div className="auth-input-wrapper">
                        <div className="auth-input-icon"><CheckCircle2 size={18} /></div>
                        <input
                            type="password"
                            placeholder="••••••••"
                            className="auth-input font-semibold"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>
                    {password && confirmPassword && password !== confirmPassword && (
                        <p className="text-rose-500 text-[10px] font-bold uppercase mt-1 pl-1">Passwords do not match</p>
                    )}
                </div>

                <button
                    type="submit"
                    className="w-full bg-primary py-4 rounded-xl flex items-center justify-center gap-3 text-white font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-[0.98] border-none cursor-pointer mt-2"
                >
                    <span className="uppercase tracking-widest text-sm">Update Password</span>
                    <ArrowRight size={20} />
                </button>
            </form>
        </div>
    );
};

export default ResetPasswordStep;
