import React, { useState, useEffect } from 'react';
import { Bell, CalendarClock, BookOpen } from 'lucide-react';

const NotificationSettings = () => {
    const [emailAlerts, setEmailAlerts] = useState(() => {
        return JSON.parse(localStorage.getItem('emailAlerts') ?? 'true');
    });
    const [assignmentReminders, setAssignmentReminders] = useState(() => {
        return JSON.parse(localStorage.getItem('assignmentReminders') ?? 'true');
    });
    const [courseUpdates, setCourseUpdates] = useState(() => {
        return JSON.parse(localStorage.getItem('courseUpdates') ?? 'false');
    });

    useEffect(() => {
        localStorage.setItem('emailAlerts', JSON.stringify(emailAlerts));
        localStorage.setItem('assignmentReminders', JSON.stringify(assignmentReminders));
        localStorage.setItem('courseUpdates', JSON.stringify(courseUpdates));
    }, [emailAlerts, assignmentReminders, courseUpdates]);

    const Toggle = ({ enabled, setEnabled }) => (
        <button
            type="button"
            onClick={() => setEnabled(!enabled)}
            className={`w-12 h-6 rounded-full p-1 transition-colors border-none cursor-pointer flex items-center ${enabled ? 'bg-emerald-500' : 'bg-gray-300'
                }`}
        >
            <div className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform ${enabled ? 'translate-x-6' : 'translate-x-0'
                }`} />
        </button>
    );

    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden mt-8">
            <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">Notification Preferences</h2>
                    <p className="text-sm text-gray-500 font-medium">Control what alerts you receive and via which channels.</p>
                </div>
            </div>

            <div className="flex flex-col divide-y divide-gray-100">
                <div className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                            <Bell size={20} />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900">Email Notifications</h3>
                            <p className="text-sm text-gray-500 font-medium mt-1">Receive critical security alerts and system announcements.</p>
                        </div>
                    </div>
                    <Toggle enabled={emailAlerts} setEnabled={setEmailAlerts} />
                </div>

                <div className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                            <CalendarClock size={20} />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900">Assignment Reminders</h3>
                            <p className="text-sm text-gray-500 font-medium mt-1">Warn me 24 hours before deadlines and scheduled exams.</p>
                        </div>
                    </div>
                    <Toggle enabled={assignmentReminders} setEnabled={setAssignmentReminders} />
                </div>

                <div className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                            <BookOpen size={20} />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900">Course Content Updates</h3>
                            <p className="text-sm text-gray-500 font-medium mt-1">New modules, lessons, or grades posted by instructors.</p>
                        </div>
                    </div>
                    <Toggle enabled={courseUpdates} setEnabled={setCourseUpdates} />
                </div>
            </div>
        </div>
    );
};

export default NotificationSettings;
