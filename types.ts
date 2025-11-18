
export enum Page {
    Dashboard = 'Dashboard',
    Attendance = 'Attendance',
    Students = 'Students',
    Teachers = 'Teachers',
    Classes = 'Classes & Courses',
    Reports = 'Reports',
    Settings = 'Settings',
    Notifications = 'Notifications',
    Calendar = 'Calendar / Events',
    Exams = 'Exams & Results'
}

export interface Student {
    id: string;
    name: string;
    gender: 'Male' | 'Female';
    course: string;
    class: string;
    parentId: string;
    profilePicture: string;
    attendance: { date: string, status: 'Present' | 'Absent' | 'Late' }[];
}

export interface Teacher {
    id: string;
    name: string;
    title: string;
    subjects: string[];
    department: string;
    contact: string;
    classes: string[];
    profilePicture: string;
}

export interface Class {
    id: string;
    name: string;
    form: number;
    course: string;
    students: Student[];
    classTeacher: Teacher;
}

export type AttendanceStatus = 'Present' | 'Absent' | 'Late' | 'Unmarked';
