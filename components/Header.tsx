
import React from 'react';
import type { Page } from '../types';
import { useDarkMode } from '../hooks/useDarkMode';
import { IconSun, IconMoon } from '../constants';

interface HeaderProps {
    currentPage: Page;
    setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setSidebarOpen }) => {
    const [theme, toggleTheme] = useDarkMode();

    return (
        <header className="sticky top-0 z-10 flex h-16 flex-shrink-0 items-center justify-between border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 sm:px-6 lg:px-8">
            <button
                type="button"
                className="text-gray-500 dark:text-gray-400 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-kwass-blue-500 lg:hidden"
                onClick={() => setSidebarOpen(true)}
            >
                <span className="sr-only">Open sidebar</span>
                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white hidden sm:block">{currentPage}</h1>
            <div className="flex items-center space-x-4">
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-800 focus:ring-kwass-blue-500"
                >
                    {theme === 'dark' ? <IconSun className="h-6 w-6" /> : <IconMoon className="h-6 w-6" />}
                </button>
                <div className="relative">
                    <button className="flex items-center space-x-2">
                        <img
                            className="h-8 w-8 rounded-full"
                            src="https://picsum.photos/seed/admin/100"
                            alt="Admin user"
                        />
                        <span className="hidden md:inline text-sm font-medium text-gray-700 dark:text-gray-300">Admin</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
