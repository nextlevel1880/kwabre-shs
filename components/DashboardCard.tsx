
import React from 'react';

interface DashboardCardProps {
    title: string;
    icon: React.ElementType;
    onClick: () => void;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, icon: Icon, onClick }) => {
    return (
        <button
            onClick={onClick}
            className="group flex flex-col items-center justify-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg hover:bg-kwass-blue-50 dark:hover:bg-gray-700 transition-all duration-300 transform hover:-translate-y-1"
        >
            <div className="p-4 rounded-full bg-kwass-blue-100 dark:bg-kwass-blue-900/50 group-hover:bg-kwass-gold-200 dark:group-hover:bg-kwass-gold-500/50 transition-colors duration-300">
                <Icon className="h-8 w-8 text-kwass-blue-700 dark:text-kwass-blue-200 group-hover:text-kwass-gold-800 dark:group-hover:text-kwass-gold-100 transition-colors duration-300" />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-gray-800 dark:text-gray-200">{title}</h3>
        </button>
    );
};

export default DashboardCard;
