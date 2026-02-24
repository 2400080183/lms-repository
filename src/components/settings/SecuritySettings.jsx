import React, { useState } from 'react';
import { Lock, CheckCircle, ShieldAlert } from 'lucide-react';

const SecuritySettings = () => {
    const [currentPass, setCurrentPass] = useState("");
    const [newPass, setNewPass] = useState("");
    const [confirmPass, setConfirmPass] = useState("");
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState(false);

    const handlePasswordChange = (e) => {
        e.preventDefault();

        if (newPass !== confirmPass || !currentPass || !newPass) {
            setError(true);
            setTimeout(() => setError(false), 3000);
            return;
        }

        setSaved(true);
        setCurrentPass("");
        setNewPass("");
        setConfirmPass("");

        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden mt-8">
            <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">Security & Privacy</h2>
                    <p className="text-sm text-gray-500 font-medium">Update your password and secure your academic account.</p>
                </div>
            </div>

            <form onSubmit={handlePasswordChange} className="p-6 space-y-6">
                {error && (
                    <div className="bg-rose-50 text-rose-600 px-4 py-3 rounded-xl border border-rose-100 font-bold flex items-center gap-2 mb-4 text-sm">
                        <ShieldAlert size={18} />
                        Passwords do not match or fields are empty.
                    </div>
                )}
                {saved && (
                    <div className="bg-emerald-50 text-emerald-600 px-4 py-3 rounded-xl border border-emerald-100 font-bold flex items-center gap-2 mb-4 text-sm">
                        <CheckCircle size={18} />
                        Password updated successfully.
                    </div>
                )}

                <div className="max-w-md space-y-5">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Current Academic Password</label>
                        <input
                            type="password"
                            value={currentPass}
                            onChange={(e) => setCurrentPass(e.target.value)}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-900 bg-gray-50"
                        />
                    </div>

                    <div className="h-px w-full bg-gray-100 my-4"></div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">New Password</label>
                        <input
                            type="password"
                            value={newPass}
                            onChange={(e) => setNewPass(e.target.value)}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-900"
                            placeholder="At least 8 characters"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Confirm New Password</label>
                        <input
                            type="password"
                            value={confirmPass}
                            onChange={(e) => setConfirmPass(e.target.value)}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-900"
                        />
                    </div>
                </div>

                <div className="pt-4 mt-6 border-t border-gray-100">
                    <button
                        type="submit"
                        className="py-3 px-8 bg-gray-900 text-white hover:bg-black rounded-xl font-bold transition-all border-none flex items-center gap-2 shadow-sm cursor-pointer"
                    >
                        <Lock size={18} /> Update Password
                    </button>
                </div>
            </form>
        </div>
    );
};

export default SecuritySettings;
