import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { COLLEGES } from '../../services/authService';
import ForgotEmailStep from '../../components/auth/ForgotEmailStep';
import ResetPasswordStep from '../../components/auth/ResetPasswordStep';

const collegeDomains = {
    "KL University": "kluniversity.in",
    "SRM University": "srm.edu",
    "VIT University": "vit.edu"
};

const ForgotPassword = () => {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [selectedCollege, setSelectedCollege] = useState(COLLEGES[0]);
    const [domain, setDomain] = useState(collegeDomains[COLLEGES[0]]);
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        setDomain(collegeDomains[selectedCollege] || "");
    }, [selectedCollege]);

    const handleEmailVerified = () => {
        // Mock API call to send OTP
        setStep(2);
    };

    const handlePasswordReset = () => {
        // Mock successful reset
        setSuccessMessage('Password reset successful! Redirecting to login...');
        setTimeout(() => {
            navigate('/login');
        }, 2000);
    };

    return (
        <div className="auth-page min-h-screen flex items-center justify-center relative overflow-hidden bg-gray-50 p-4">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="auth-card max-w-lg w-full bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-gray-100"
            >
                <div className="p-8 md:p-12">
                    <div className="flex justify-center mb-8">
                        <Link to="/" className="flex items-center gap-2 no-underline text-gray-900">
                            <div className="bg-primary p-2 rounded-xl text-white">
                                <BookOpen size={24} />
                            </div>
                            <span className="text-2xl font-bold tracking-tight">NovaLMS</span>
                        </Link>
                    </div>

                    {successMessage ? (
                        <div className="flex flex-col items-center justify-center py-8 text-center animate-in zoom-in-95 duration-500">
                            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                                <CheckCircle2 size={32} />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">Success!</h2>
                            <p className="text-gray-500 font-medium">{successMessage}</p>
                        </div>
                    ) : (
                        <>
                            {step === 1 ? (
                                <ForgotEmailStep
                                    email={email}
                                    setEmail={setEmail}
                                    onNext={handleEmailVerified}
                                    colleges={COLLEGES}
                                    selectedCollege={selectedCollege}
                                    setSelectedCollege={setSelectedCollege}
                                    domain={domain}
                                />
                            ) : (
                                <ResetPasswordStep onReset={handlePasswordReset} />
                            )}
                        </>
                    )}

                    {!successMessage && (
                        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
                            <Link to="/login" className="text-primary font-bold text-sm hover:underline no-underline uppercase tracking-wider">
                                Back to Login
                            </Link>
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default ForgotPassword;
