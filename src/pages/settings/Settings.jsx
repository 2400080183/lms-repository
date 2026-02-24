import React, { useState } from 'react';
import ProfileSettings from '../../components/settings/ProfileSettings';
import AppearanceSettings from '../../components/settings/AppearanceSettings';
import NotificationSettings from '../../components/settings/NotificationSettings';
import SecuritySettings from '../../components/settings/SecuritySettings';

const Settings = () => {
    return (
        <div className="space-y-6 max-w-5xl">
            <header className="mb-2">
                <h1 className="text-3xl font-bold mb-2 text-gray-900">Platform Settings</h1>
                <p className="text-gray-500 font-medium">Manage your profile, adjust preferences, and secure your account.</p>
            </header>

            <ProfileSettings />
            <AppearanceSettings />
            <NotificationSettings />
            <SecuritySettings />
        </div>
    );
};

export default Settings;
