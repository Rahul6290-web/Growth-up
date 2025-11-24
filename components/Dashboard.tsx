import React from 'react';
import { Course } from '../types';
import { Play, Clock, BookOpen, Trophy } from 'lucide-react';

interface DashboardProps {
  courses: Course[];
  onCourseClick: (course: Course) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ courses, onCourseClick }) => {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-500 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Welcome back, Alex!</h1>
        <p className="text-emerald-100 mb-6">You've completed 80% of your weekly goals. Keep growing!</p>
        <div className="flex gap-4">
          <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl flex items-center gap-3">
            <Trophy className="w-8 h-8 text-yellow-300" />
            <div>
              <p className="text-sm text-emerald-100">Current Rank</p>
              <p className="font-bold">Top 5%</p>
            </div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-200" />
            <div>
              <p className="text-sm text-emerald-100">Lessons</p>
              <p className="font-bold">12 Completed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Continue Learning</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div 
              key={course.id} 
              onClick={() => onCourseClick(course)}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-slate-100 overflow-hidden group"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={course.thumbnail} 
                  alt={course.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-white/90 p-3 rounded-full">
                    <Play className="w-6 h-6 text-emerald-600 ml-1" />
                  </div>
                </div>
                {course.progress && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-200">
                    <div 
                      className="h-full bg-emerald-500" 
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                    {course.category}
                  </span>
                  <div className="flex items-center text-slate-400 text-xs gap-1">
                    <Clock className="w-3 h-3" />
                    {course.duration}
                  </div>
                </div>
                <h3 className="font-bold text-slate-800 mb-1 line-clamp-1">{course.title}</h3>
                <p className="text-sm text-slate-500 mb-4">by {course.instructor}</p>
                <div className="flex items-center justify-between text-sm text-slate-500 border-t border-slate-100 pt-4">
                  <span>{course.lessons} Lessons</span>
                  <span className="text-emerald-600 font-medium">Resume</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;