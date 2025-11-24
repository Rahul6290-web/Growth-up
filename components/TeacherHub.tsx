import React, { useState } from 'react';
import { generateLessonPlan } from '../services/geminiService';
import { BookOpen, CheckCircle, Loader2 } from 'lucide-react';

const TeacherHub: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [plan, setPlan] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic) return;
    setLoading(true);
    try {
      const result = await generateLessonPlan(topic);
      setPlan(result);
    } catch (e) {
      alert("Error generating plan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-slate-800">Teacher Resource Center</h1>
      
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <BookOpen className="text-emerald-600" /> AI Lesson Planner
        </h2>
        <div className="flex gap-4 mb-6">
          <input 
            type="text" 
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter a topic (e.g., Photosynthesis for Grade 5)"
            className="flex-1 border border-slate-200 rounded-xl px-4 py-2"
          />
          <button 
            onClick={handleGenerate}
            disabled={loading || !topic}
            className="bg-emerald-600 text-white px-6 rounded-xl font-medium hover:bg-emerald-700 disabled:opacity-50 flex items-center gap-2"
          >
            {loading && <Loader2 className="animate-spin w-4 h-4" />}
            Generate Plan
          </button>
        </div>
        
        {plan && (
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 prose prose-emerald max-w-none">
            <h3 className="text-md font-bold text-slate-700 mb-2">Generated Plan</h3>
            <div className="whitespace-pre-wrap text-slate-600 text-sm">
              {plan}
            </div>
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 opacity-60">
             <h3 className="font-semibold mb-2">Student Analytics</h3>
             <p className="text-sm text-slate-500">Coming soon</p>
         </div>
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 opacity-60">
             <h3 className="font-semibold mb-2">Quiz Builder</h3>
             <p className="text-sm text-slate-500">Coming soon</p>
         </div>
      </div>
    </div>
  );
};

export default TeacherHub;