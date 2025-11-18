
import React from 'react';
import { MOCK_TEACHERS } from '../constants';

const Teachers: React.FC = () => {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                 <div className="sm:flex sm:items-center sm:justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Teacher Management</h2>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">View and manage teacher profiles and assignments.</p>
                    </div>
                    <div className="mt-4 sm:mt-0 sm:ml-4">
                        <button className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-kwass-blue-600 hover:bg-kwass-blue-700">Add Teacher</button>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {MOCK_TEACHERS.map((teacher) => (
                        <div key={teacher.id} className="col-span-1 bg-white dark:bg-gray-900 rounded-lg shadow divide-y divide-gray-200 dark:divide-gray-700 border border-gray-200 dark:border-gray-700">
                            <div className="w-full flex items-center justify-between p-6 space-x-6">
                                <div className="flex-1 truncate">
                                    <div className="flex items-center space-x-3">
                                        <h3 className="text-gray-900 dark:text-white text-sm font-medium truncate">{teacher.name}</h3>
                                        <span className="flex-shrink-0 inline-block px-2 py-0.5 text-green-800 dark:text-green-300 text-xs font-medium bg-green-100 dark:bg-green-900/50 rounded-full">{teacher.title}</span>
                                    </div>
                                    <p className="mt-1 text-gray-500 dark:text-gray-400 text-sm truncate">{teacher.department} Department</p>
                                </div>
                                <img className="w-10 h-10 bg-gray-300 rounded-full flex-shrink-0" src={teacher.profilePicture} alt="" />
                            </div>
                            <div>
                                <div className="-mt-px flex divide-x divide-gray-200 dark:divide-gray-700">
                                    <div className="w-0 flex-1 flex">
                                        <a href={`mailto:${teacher.contact}`} className="relative -mr-px w-0 flex-1 inline-flex items-center justify-center py-4 text-sm text-gray-700 dark:text-gray-300 font-medium border border-transparent rounded-bl-lg hover:text-gray-500 dark:hover:text-gray-100">
                                            <svg className="w-5 h-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M3 4a2 2 0 00-2 2v1.161l8.441 4.221a1.25 1.25 0 001.118 0L19 7.162V6a2 2 0 00-2-2H3z" /><path d="M19 8.839l-7.77 3.885a2.75 2.75 0 01-2.46 0L1 8.839V14a2 2 0 002 2h14a2 2 0 002-2V8.839z" /></svg>
                                            <span className="ml-3">Email</span>
                                        </a>
                                    </div>
                                    <div className="-ml-px w-0 flex-1 flex">
                                        <a href={`tel:${teacher.contact}`} className="relative w-0 flex-1 inline-flex items-center justify-center py-4 text-sm text-gray-700 dark:text-gray-300 font-medium border border-transparent rounded-br-lg hover:text-gray-500 dark:hover:text-gray-100">
                                            <svg className="w-5 h-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M2 3.5A1.5 1.5 0 013.5 2h1.148a1.5 1.5 0 011.465 1.175l.716 3.223a1.5 1.5 0 01-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 006.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 011.767-1.052l3.223.716A1.5 1.5 0 0118 15.352V16.5a1.5 1.5 0 01-1.5 1.5h-1.5A11.5 11.5 0 013.5 6.5V5A1.5 1.5 0 015 3.5h.5a.5.5 0 000-1H5A1.5 1.5 0 003.5 2h-1A1.5 1.5 0 001 3.5v1A11.5 11.5 0 0012.5 16h1a1.5 1.5 0 001.5-1.5v-1.5a.5.5 0 00-1 0v1.5a.5.5 0 01-.5.5h-1A10.5 10.5 0 013 6.5v-1A.5.5 0 013.5 5h.5a.5.5 0 000-1H3.5z" clipRule="evenodd" /></svg>
                                            <span className="ml-3">Call</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Teachers;
