import React from 'react';
// Fix: 'Page' was imported as a type-only import, but used as a value. Changed to a regular import.
import { Page } from '../types';
import DashboardCard from '../components/DashboardCard';
import { SCHOOL_NAME, SCHOOL_MOTTO, MENU_ITEMS } from '../constants';

interface DashboardProps {
    setCurrentPage: (page: Page) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setCurrentPage }) => {
    
    const dashboardItems = MENU_ITEMS.filter(item => item.name !== Page.Dashboard);

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <header className="mb-8 p-6 rounded-lg bg-kwass-blue-700 dark:bg-kwass-blue-900 text-white shadow-lg flex items-center space-x-6">
                <img className="h-20 w-20" src="https://i.ibb.co/L5hS0Z4/kwass-logo.png" alt="KWASS Logo" />
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">{SCHOOL_NAME}</h1>
                    <p className="text-kwass-blue-200 italic">{SCHOOL_MOTTO}</p>
                </div>
            </header>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
                {dashboardItems.map(item => (
                    <DashboardCard
                        key={item.name}
                        title={item.name}
                        icon={item.icon}
                        onClick={() => setCurrentPage(item.name)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Dashboard;