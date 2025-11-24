import React, { useState } from 'react';
import { ViewState, Course } from './types';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ChatInterface from './components/ChatInterface';
import MagicStudio from './components/MagicStudio';
import VideoGenerator from './components/VideoGenerator';
import TeacherHub from './components/TeacherHub';

// Mock Data
const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Digital Marketing Mastery',
    instructor: 'Sarah Jenkins',
    thumbnail: 'https://picsum.photos/400/225?random=1',
    duration: '4h 30m',
    lessons: 24,
    category: 'Business',
    progress: 75
  },
  {
    id: '2',
    title: 'Advanced React Patterns',
    instructor: 'Mike Chen',
    thumbnail: 'https://picsum.photos/400/225?random=2',
    duration: '6h 15m',
    lessons: 32,
    category: 'Development',
    progress: 30
  },
  {
    id: '3',
    title: 'Introduction to Psychology',
    instructor: 'Dr. Emily Alcott',
    thumbnail: 'https://picsum.photos/400/225?random=3',
    duration: '5h 45m',
    lessons: 18,
    category: 'Science',
    progress: 0
  },
  {
    id: '4',
    title: 'Creative Writing Workshop',
    instructor: 'James Wilson',
    thumbnail: 'https://picsum.photos/400/225?random=4',
    duration: '3h 20m',
    lessons: 12,
    category: 'Arts',
    progress: 10
  }
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const handleCourseClick = (course: Course) => {
    setSelectedCourse(course);
    // In a full app, this would navigate to a CourseDetail view
    // For this demo, we'll just log it or show an alert, or maybe switch view
    console.log("Course selected:", course.title);
  };

  const renderContent = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <Dashboard courses={MOCK_COURSES} onCourseClick={handleCourseClick} />;
      case ViewState.CHATBOT:
        return <ChatInterface />;
      case ViewState.MAGIC_STUDIO:
        return <MagicStudio />;
      case ViewState.ANIMATE:
        return <VideoGenerator />;
      case ViewState.TEACHER_HUB:
        return <TeacherHub />;
      default:
        return <Dashboard courses={MOCK_COURSES} onCourseClick={handleCourseClick} />;
    }
  };

  return (
    <Layout currentView={currentView} onNavigate={setCurrentView}>
      {renderContent()}
    </Layout>
  );
};

export default App;