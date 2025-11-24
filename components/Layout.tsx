import React from 'react';
import { ViewState } from '../types';
import { Home, MessageSquare, Wand2, Film, GraduationCap, Menu, X, Settings } from 'lucide-react';

interface LayoutProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ currentView, onNavigate, children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const NavItem = ({ view, icon: Icon, label }: { view: ViewState; icon: any; label: string }) => (
    <button
      onClick={() => {
        onNavigate(view);
        setIsMobileMenuOpen(false);
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
        currentView === view 
          ? 'bg-emerald-600 text-white shadow-emerald-500/30 shadow-lg' 
          : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      <Icon className={`w-5 h-5 ${currentView === view ? 'text-white' : 'text-slate-400 group-hover:text-emerald-600'}`} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-slate-200 fixed h-full z-10">
        <div className="p-8">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center shadow-emerald-500/30 shadow-lg">
              <GraduationCap className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-slate-800 tracking-tight">Growth Up</span>
          </div>
          
          <nav className="space-y-2">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-4">Learning</div>
            <NavItem view={ViewState.DASHBOARD} icon={Home} label="Dashboard" />
            <NavItem view={ViewState.CHATBOT} icon={MessageSquare} label="AI Tutor" />
            
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-8 mb-4 px-4">Creative Studio</div>
            <NavItem view={ViewState.MAGIC_STUDIO} icon={Wand2} label="Magic Editor" />
            <NavItem view={ViewState.ANIMATE} icon={Film} label="Veo Video" />

            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-8 mb-4 px-4">Instructors</div>
            <NavItem view={ViewState.TEACHER_HUB} icon={Settings} label="Teacher Hub" />
          </nav>
        </div>
        
        <div className="mt-auto p-6 border-t border-slate-100">
           <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-slate-200 rounded-full overflow-hidden">
               <img src="https://picsum.photos/100/100" alt="Profile" className="w-full h-full object-cover" />
             </div>
             <div>
               <p className="text-sm font-semibold text-slate-800">Alex Student</p>
               <p className="text-xs text-slate-500">Pro Member</p>
             </div>
           </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed w-full bg-white z-20 border-b border-slate-200 px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-600 rounded-md flex items-center justify-center">
             <GraduationCap className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-slate-800">Growth Up</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-10 pt-20 px-6 lg:hidden">
          <nav className="space-y-2">
             <NavItem view={ViewState.DASHBOARD} icon={Home} label="Dashboard" />
             <NavItem view={ViewState.CHATBOT} icon={MessageSquare} label="AI Tutor" />
             <NavItem view={ViewState.MAGIC_STUDIO} icon={Wand2} label="Magic Editor" />
             <NavItem view={ViewState.ANIMATE} icon={Film} label="Veo Video" />
             <NavItem view={ViewState.TEACHER_HUB} icon={Settings} label="Teacher Hub" />
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 lg:ml-72 pt-16 lg:pt-0 min-h-screen transition-all">
        {children}
      </main>
    </div>
  );
};

export default Layout;