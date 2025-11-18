
import React from 'react';
import type { Page } from '../types';
import { SCHOOL_NAME } from '../constants';
import { MENU_ITEMS } from '../constants';

interface SidebarProps {
    currentPage: Page;
    setCurrentPage: (page: Page) => void;
    sidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage, sidebarOpen, setSidebarOpen }) => {
    
    const NavLink: React.FC<{ page: Page }> = ({ page }) => {
        const item = MENU_ITEMS.find(i => i.name === page);
        if (!item) return null;
        const Icon = item.icon;
        const isActive = currentPage === page;
        return (
            <a
                href="#"
                onClick={(e) => {
                    e.preventDefault();
                    setCurrentPage(page);
                    setSidebarOpen(false);
                }}
                className={`group flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 ${
                    isActive
                        ? 'bg-kwass-blue-700 text-white'
                        : 'text-kwass-blue-100 hover:bg-kwass-blue-800 hover:text-white'
                }`}
            >
                <Icon className={`mr-3 h-6 w-6 flex-shrink-0 ${isActive ? 'text-white' : 'text-kwass-blue-300 group-hover:text-white'}`} />
                {page}
            </a>
        );
    };

    const sidebarContent = (
        <div className="flex min-h-0 flex-1 flex-col bg-kwass-blue-900">
            <div className="flex flex-shrink-0 items-center justify-center p-4">
                 <img className="h-12 w-auto" src="https://i.ibb.co/L5hS0Z4/kwass-logo.png" alt="KWASS Logo" />
                 <h1 className="ml-3 text-xl font-bold text-white tracking-wider">{SCHOOL_NAME}</h1>
            </div>
            <div className="flex flex-1 flex-col overflow-y-auto pt-5 pb-4">
                <nav className="flex-1 space-y-1 px-2">
                    {MENU_ITEMS.map((item) => (
                        <NavLink key={item.name} page={item.name} />
                    ))}
                </nav>
            </div>
        </div>
    );

    return (
        <>
            {/* Mobile sidebar */}
            <div className={`relative z-40 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`} role="dialog" aria-modal="true">
                <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)}></div>
                <div className="fixed inset-0 z-40 flex">
                    <div className="relative flex w-full max-w-xs flex-1 flex-col">
                        <div className="absolute top-0 right-0 -mr-12 pt-2">
                            <button type="button" onClick={() => setSidebarOpen(false)} className="ml-1 flex h-10 w-10 items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
                                <span className="sr-only">Close sidebar</span>
                                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        {sidebarContent}
                    </div>
                    <div className="w-14 flex-shrink-0" aria-hidden="true"></div>
                </div>
            </div>

            {/* Static sidebar for desktop */}
            <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
                {sidebarContent}
            </div>
        </>
    );
};

export default Sidebar;
