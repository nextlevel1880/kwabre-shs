import React from 'react';

// Recharts is loaded from a CDN, so we declare it as a global.
// Ensure you have the Recharts CDN script in your index.html.
declare const Recharts: any;

const Reports: React.FC = () => {
    // Defensively check if the Recharts global has been loaded from the CDN.
    // This can prevent a crash if the script fails to load or there's a race condition.
    if (typeof Recharts === 'undefined' || !Recharts.BarChart) {
        return (
            <div className="p-4 sm:p-6 lg:p-8">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Charts Unavailable</h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">The charting library (Recharts) could not be loaded. Please check your internet connection and refresh the page.</p>
                </div>
            </div>
        );
    }

    const { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } = Recharts;

    const attendanceData = [
        { name: 'Mon', Present: 28, Absent: 2, Late: 1 },
        { name: 'Tue', Present: 29, Absent: 1, Late: 1 },
        { name: 'Wed', Present: 31, Absent: 0, Late: 0 },
        { name: 'Thu', Present: 27, Absent: 3, Late: 1 },
        { name: 'Fri', Present: 30, Absent: 1, Late: 0 },
    ];

    const performanceData = [
        { subject: 'Math', 'Avg Score': 78, 'Pass Rate': 92 },
        { subject: 'Science', 'Avg Score': 85, 'Pass Rate': 98 },
        { subject: 'English', 'Avg Score': 72, 'Pass Rate': 88 },
        { subject: 'History', 'Avg Score': 81, 'Pass Rate': 95 },
    ];

    const ReportCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{title}</h3>
            {children}
        </div>
    );

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Reports Dashboard</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <ReportCard title="Weekly Attendance Summary (Form 3 Science A)">
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={attendanceData}>
                                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-600" />
                                <XAxis dataKey="name" className="text-xs fill-current text-gray-600 dark:text-gray-400" />
                                <YAxis className="text-xs fill-current text-gray-600 dark:text-gray-400" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'rgba(31, 41, 55, 0.8)',
                                        borderColor: '#4B5563',
                                        color: '#F9FAFB'
                                    }}
                                />
                                <Legend />
                                <Bar dataKey="Present" fill="#10B981" />
                                <Bar dataKey="Absent" fill="#EF4444" />
                                <Bar dataKey="Late" fill="#F59E0B" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </ReportCard>
                <ReportCard title="Academic Performance (Term 1)">
                     <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={performanceData} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-600" />
                                <XAxis type="number" className="text-xs fill-current text-gray-600 dark:text-gray-400" />
                                <YAxis dataKey="subject" type="category" className="text-xs fill-current text-gray-600 dark:text-gray-400" width={80}/>
                                <Tooltip 
                                    contentStyle={{
                                        backgroundColor: 'rgba(31, 41, 55, 0.8)',
                                        borderColor: '#4B5563',
                                        color: '#F9FAFB'
                                    }}
                                />
                                <Legend />
                                <Bar dataKey="Avg Score" fill="#3B82F6" />
                                <Bar dataKey="Pass Rate" fill="#8B5CF6" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </ReportCard>

                <div className="lg:col-span-2">
                    <ReportCard title="Quick Reports">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                             <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                <h4 className="font-semibold text-gray-800 dark:text-gray-200">Generate Report Cards</h4>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Download individual or class report cards.</p>
                                <button className="mt-3 text-sm font-medium text-kwass-blue-600 dark:text-kwass-blue-400 hover:underline">Generate</button>
                            </div>
                             <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                <h4 className="font-semibold text-gray-800 dark:text-gray-200">Export Absentee List</h4>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Get a PDF or Excel file of today's absentees.</p>
                                <button className="mt-3 text-sm font-medium text-kwass-blue-600 dark:text-kwass-blue-400 hover:underline">Export</button>
                            </div>
                             <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                <h4 className="font-semibold text-gray-800 dark:text-gray-200">Behavioral Records</h4>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">View and manage student discipline reports.</p>
                                <button className="mt-3 text-sm font-medium text-kwass-blue-600 dark:text-kwass-blue-400 hover:underline">View</button>
                            </div>
                        </div>
                    </ReportCard>
                </div>

            </div>
        </div>
    );
};

export default Reports;