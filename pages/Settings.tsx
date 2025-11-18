
import React from 'react';

const Settings: React.FC = () => {

    const SettingCard = ({ title, description, buttonText }: {title: string, description: string, buttonText: string}) => (
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 flex justify-between items-center">
            <div>
                <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">{title}</h3>
                <p className="mt-1 max-w-2xl text-sm text-gray-500 dark:text-gray-400">{description}</p>
            </div>
            <button
                type="button"
                className="ml-4 inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 shadow-sm text-sm font-medium rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
            >
                {buttonText}
            </button>
        </div>
    );


    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Controls & Settings</h2>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Manage school-wide settings and data.</p>
            </div>
            
            <div className="space-y-6">
                <SettingCard title="User Accounts" description="Add, remove, or edit student, teacher, and admin accounts." buttonText="Manage Users" />
                <SettingCard title="School Categories" description="Manage clubs, departments, houses, and prefect groups." buttonText="Manage Categories" />
                <SettingCard title="System Data" description="Backup or restore the application's data." buttonText="Backup/Restore" />
                 <SettingCard title="Notifications" description="Send announcements and push notifications to users." buttonText="Send Notification" />
            </div>
        </div>
    );
};

export default Settings;
