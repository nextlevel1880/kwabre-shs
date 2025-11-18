
import React, { useState, useMemo } from 'react';
import { COURSES, FORMS, MOCK_CLASSES } from '../constants';
import type { Student, AttendanceStatus } from '../types';

const Attendance: React.FC = () => {
    const [selectedCourse, setSelectedCourse] = useState(COURSES[0]);
    const [selectedForm, setSelectedForm] = useState(FORMS[2]);
    const [selectedClassId, setSelectedClassId] = useState('');
    const [attendance, setAttendance] = useState<Record<string, AttendanceStatus>>({});
    const [searchTerm, setSearchTerm] = useState('');

    const availableClasses = useMemo(() => {
        return MOCK_CLASSES.filter(c => c.course === selectedCourse && c.form === selectedForm);
    }, [selectedCourse, selectedForm]);

    const currentClass = MOCK_CLASSES.find(c => c.id === selectedClassId);

    const filteredStudents = useMemo(() => {
        if (!currentClass) return [];
        return currentClass.students.filter(student =>
            student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.id.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [currentClass, searchTerm]);

    const setStudentStatus = (studentId: string, status: AttendanceStatus) => {
        setAttendance(prev => ({ ...prev, [studentId]: status }));
    };

    const attendanceSummary = useMemo(() => {
        if (!currentClass) return { present: 0, absent: 0, late: 0, unmarked: 0 };
        const students = currentClass.students;
        return {
            present: students.filter(s => attendance[s.id] === 'Present').length,
            absent: students.filter(s => attendance[s.id] === 'Absent').length,
            late: students.filter(s => attendance[s.id] === 'Late').length,
            unmarked: students.filter(s => !attendance[s.id] || attendance[s.id] === 'Unmarked').length,
        };
    }, [attendance, currentClass]);

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Select Class</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label htmlFor="course" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Course</label>
                        <select id="course" value={selectedCourse} onChange={e => { setSelectedCourse(e.target.value); setSelectedClassId(''); }} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-kwass-blue-500 focus:border-kwass-blue-500 sm:text-sm rounded-md">
                            {COURSES.map(course => <option key={course}>{course}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="form" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Form</label>
                        <select id="form" value={selectedForm} onChange={e => { setSelectedForm(Number(e.target.value)); setSelectedClassId(''); }} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-kwass-blue-500 focus:border-kwass-blue-500 sm:text-sm rounded-md">
                            {FORMS.map(form => <option key={form}>{form}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="class" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Class</label>
                        <select id="class" value={selectedClassId} onChange={e => setSelectedClassId(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-kwass-blue-500 focus:border-kwass-blue-500 sm:text-sm rounded-md" disabled={!availableClasses.length}>
                            <option value="">{availableClasses.length > 0 ? 'Select a class' : 'No classes available'}</option>
                            {availableClasses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            {currentClass && (
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <div className="md:flex md:items-center md:justify-between mb-4">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Attendance for {currentClass.name}</h2>
                        <input type="text" placeholder="Search student..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="mt-2 md:mt-0 w-full md:w-1/3 p-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 rounded-md"/>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 text-center">
                        <div className="p-4 bg-green-100 dark:bg-green-900/50 rounded-lg"><span className="font-bold text-green-800 dark:text-green-300">{attendanceSummary.present}</span> Present</div>
                        <div className="p-4 bg-red-100 dark:bg-red-900/50 rounded-lg"><span className="font-bold text-red-800 dark:text-red-300">{attendanceSummary.absent}</span> Absent</div>
                        <div className="p-4 bg-yellow-100 dark:bg-yellow-900/50 rounded-lg"><span className="font-bold text-yellow-800 dark:text-yellow-300">{attendanceSummary.late}</span> Late</div>
                        <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg"><span className="font-bold text-gray-800 dark:text-gray-300">{attendanceSummary.unmarked}</span> Unmarked</div>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead className="bg-gray-50 dark:bg-gray-700">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Student</th>
                                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                {filteredStudents.map(student => (
                                    <tr key={student.id}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 h-10 w-10">
                                                    <img className="h-10 w-10 rounded-full" src={student.profilePicture} alt="" />
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-gray-900 dark:text-white">{student.name}</div>
                                                    <div className="text-sm text-gray-500 dark:text-gray-400">{student.id}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex justify-end items-center space-x-2">
                                                <button onClick={() => setStudentStatus(student.id, 'Present')} className={`px-3 py-1 text-xs rounded-full transition-colors ${attendance[student.id] === 'Present' ? 'bg-green-500 text-white' : 'bg-green-100 text-green-800 hover:bg-green-200 dark:bg-green-900/50 dark:text-green-300 dark:hover:bg-green-900'}`}>Present</button>
                                                <button onClick={() => setStudentStatus(student.id, 'Absent')} className={`px-3 py-1 text-xs rounded-full transition-colors ${attendance[student.id] === 'Absent' ? 'bg-red-500 text-white' : 'bg-red-100 text-red-800 hover:bg-red-200 dark:bg-red-900/50 dark:text-red-300 dark:hover:bg-red-900'}`}>Absent</button>
                                                <button onClick={() => setStudentStatus(student.id, 'Late')} className={`px-3 py-1 text-xs rounded-full transition-colors ${attendance[student.id] === 'Late' ? 'bg-yellow-500 text-white' : 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200 dark:bg-yellow-900/50 dark:text-yellow-300 dark:hover:bg-yellow-900'}`}>Late</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filteredStudents.length === 0 && (
                                    <tr>
                                        <td colSpan={2} className="text-center py-10 text-gray-500 dark:text-gray-400">No students found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    <div className="mt-6 flex justify-end space-x-3">
                        <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">Export</button>
                        <button className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-kwass-blue-600 hover:bg-kwass-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-kwass-blue-500">Submit Attendance</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Attendance;
