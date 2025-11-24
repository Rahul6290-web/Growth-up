export interface Course {
  id: string;
  title: string;
  instructor: string;
  thumbnail: string;
  duration: string;
  lessons: number;
  category: string;
  progress?: number;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  COURSE_DETAIL = 'COURSE_DETAIL',
  CHATBOT = 'CHATBOT',
  MAGIC_STUDIO = 'MAGIC_STUDIO', // Image editing
  ANIMATE = 'ANIMATE', // Video generation
  TEACHER_HUB = 'TEACHER_HUB'
}

export interface User {
  name: string;
  role: 'student' | 'teacher';
  avatar: string;
}