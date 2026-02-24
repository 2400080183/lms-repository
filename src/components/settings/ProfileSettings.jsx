import React, { useState } from 'react';
import { User, Mail, Shield, Save, CheckCircle } from 'lucide-react';

const ProfileSettings = () => {
    const [name, setName] = useState("Student User");
    const [email, setEmail] = useState("student@novalms.edu");
    const [saved, setSaved] = useState(false);

    const handleSave = (e) => {
        e.preventDefault();
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">Profile Settings</h2>
                    <p className="text-sm text-gray-500 font-medium">Update your academic profile and contact details.</p>
                </div>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-6">
                <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-1 space-y-2">
                        <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                            <User size={16} /> Full Legal Name
                        </label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-900 font-medium"
                        />
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-1 space-y-2">
                        <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                            <Mail size={16} /> Primary Email Address
                        </label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-gray-900 font-medium"
                        />
                    </div>

                    <div className="flex-1 space-y-2">
                        <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                            <Shield size={16} /> Identity Role
                        </label>
                        <input
                            type="text"
                            readOnly
                            value="Student"
                            className="w-full border border-gray-100 rounded-xl px-4 py-3 bg-gray-50 text-gray-500 font-bold uppercase tracking-wider cursor-not-allowed"
                        />
                    </div>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-gray-100">
                    <span className="text-sm text-gray-500 font-medium italic">Changes will reflect across all portals instantly.</span>
                    <button
                        type="submit"
                        className={`py-3 px-8 rounded-xl font-bold transition-all border-none flex items-center gap-2 shadow-sm cursor-pointer ${saved ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-primary text-white hover:bg-blue-700'
                            }`}
                    >
                        {saved ? (
                            <><CheckCircle size={18} /> Saved</>
                        ) : (
                            <><Save size={18} /> Update Profile</>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ProfileSettings;
