export type BoardType = 'CBSE' | 'ICSE' | 'UP Board' | 'All Boards';

export type ClassLevel = 'Class 9' | 'Class 10' | 'Class 11' | 'Class 12';

export interface ClassInfo {
  id: string;
  className: ClassLevel;
  tagline: string;
  description: string;
  boards: string[];
  keyFocus: string[];
  subjects: string[];
}

export interface SubjectItem {
  id: string;
  name: string;
  category: 'Class 9-10' | 'Class 11-12';
  stream?: 'Science' | 'Commerce' | 'General';
  description: string;
  iconName: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  subject: string;
  qualification: string;
  experience: string;
  specialization: string;
  photoUrl: string;
}

export interface BatchInfo {
  id: string;
  classLevel: ClassLevel;
  board: string;
  subjects: string;
  days: string;
  timing: string;
  startDate: string;
  mode: 'Offline (At Kakadeo Center)' | 'Hybrid';
  seatsLeft?: number;
}

export interface ResultItem {
  id: string;
  studentName: string;
  classLevel: string;
  board: string;
  year: string;
  score: string;
  school?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: 'Student' | 'Parent';
  classInfo: string;
  board: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export interface EnquiryFormData {
  studentName: string;
  parentName: string;
  classLevel: ClassLevel;
  board: 'CBSE' | 'ICSE' | 'UP Board';
  subject: string;
  phone: string;
  message: string;
}
