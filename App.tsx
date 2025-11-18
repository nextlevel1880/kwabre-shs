
import React, { useState } from 'react';
import type { Page } from './types';
import { Page as PageEnum } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Attendance from './pages/Attendance';
import Students from './pages/Students';
import Teachers from './pages/Teachers';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Calendar from './pages/Calendar';

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>(PageEnum.Dashboard);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const renderPage = () => {
        switch (currentPage) {
            case PageEnum.Dashboard:
                return <Dashboard setCurrentPage={setCurrentPage} />;
            case PageEnum.Attendance:
                return <Attendance />;
            case PageEnum.Students:
                return <Students />;
            case PageEnum.Teachers:
                return <Teachers />;
            case PageEnum.Reports:
                return <Reports />;
            case PageEnum.Settings:
                return <Settings />;
            case PageEnum.Calendar:
                return <Calendar />;
            case PageEnum.Classes:
            case PageEnum.Exams:
            case PageEnum.Notifications:
                 return <div className="p-8"><h1 className="text-2xl font-bold dark:text-white">Coming Soon</h1><p className="dark:text-gray-400">This feature is under development.</p></div>;
            default:
                return <Dashboard setCurrentPage={setCurrentPage} />;
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
            <Sidebar 
                currentPage={currentPage} 
                setCurrentPage={setCurrentPage}
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
            />
            <div className="flex flex-1 flex-col lg:pl-64">
                <Header 
                    currentPage={currentPage} 
                    setSidebarOpen={setSidebarOpen}
                />
                <main className="flex-1">
                    {renderPage()}
                </main>
            </div>
        </div>
    );
}

export default App;
