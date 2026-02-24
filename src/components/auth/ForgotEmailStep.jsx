import React from 'react';
import { Mail, ArrowRight, School } from 'lucide-react';

const ForgotEmailStep = ({ email, setEmail, onNext, colleges, selectedCollege, setSelectedCollege, domain }) => {
    return (
        <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Reset Password</h2>
                <p className="text-gray-500 text-sm font-medium">Enter your institutional email to receive a verification code.</p>
            </div>

            <div className="flex flex-col gap-4">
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
                            {colleges.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                </div>

                {/* Email Field */}
                <div className="flex flex-col gap-1.5 w-full">
                    <label className="auth-label">Institutional Email</label>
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
                    <p className="text-[11px] text-gray-500 font-bold uppercase tracking-wider text-left pl-1 mt-1">
                        We'll send a code to your <span className="text-primary">{domain}</span> ID
                    </p>
                </div>

                <button
                    onClick={onNext}
                    disabled={!email}
                    className="w-full bg-primary py-4 rounded-xl flex items-center justify-center gap-3 text-white font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-[0.98] border-none cursor-pointer mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <span className="uppercase tracking-widest text-sm">Send Verification Code</span>
                    <ArrowRight size={20} />
                </button>
            </div>
        </div>
    );
};

export default ForgotEmailStep;
