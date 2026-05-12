import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  PieChart, 
  MessageSquareHeart, 
  Bot, 
  Settings, 
  HelpCircle, 
  ArrowLeftToLine, 
  Menu, 
  X, 
  MessageSquare, 
  Briefcase, 
  AlertTriangle, 
  Users 
} from 'lucide-react';
import { cn } from './lib/utils';

import DashboardPreview from './components/DashboardPreview';
import AnalyticsView from './components/AnalyticsView';
import NpsView from './components/NpsView';
import AssistantView from './components/AssistantView';
import CsmWorkloadView from './components/CsmWorkloadView';
import ChurnRiskView from './components/ChurnRiskView';
import UsersAndProductView from './components/UsersAndProductView';

type TabType = 'dashboard' | 'analytics' | 'nps' | 'workload' | 'churn' | 'users';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="flex h-screen bg-white overflow-hidden relative">
      {/* Sidebar Overlay for Mobile */}
      {isSidebarOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-gray-900/50" onClick={() => setIsSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <div 
        className={cn(
          "fixed inset-y-0 left-0 z-50 transition-transform duration-300 md:relative bg-[#F9FAFA] border-r border-gray-100 flex flex-col",
          isSidebarOpen ? "w-64 translate-x-0" : "-translate-x-full md:w-20 md:translate-x-0"
        )}
      >
        <div className={cn("p-4 md:p-6 flex items-center", isSidebarOpen ? "justify-between" : "justify-center")}>
          <div className={cn("font-display font-bold text-xl text-primary flex items-center gap-2", !isSidebarOpen && "md:hidden")}>
             <div className="w-6 h-6 bg-primary rounded shrink-0" />
             <span className="truncate">DISTRO CS</span>
          </div>
          {isSidebarOpen ? (
            <div className="flex items-center gap-2">
               <button onClick={() => setIsSidebarOpen(false)} className="text-gray-400 hover:text-gray-600 hidden md:block">
                 <ArrowLeftToLine size={18} />
               </button>
               <button onClick={() => setIsSidebarOpen(false)} className="text-gray-400 hover:text-gray-600 md:hidden">
                 <X size={20} />
               </button>
            </div>
          ) : (
             <div className="hidden md:flex justify-center w-full">
                <div className="w-6 h-6 bg-primary rounded cursor-pointer" onClick={() => setIsSidebarOpen(true)} />
             </div>
          )}
        </div>
        
        {isSidebarOpen && (
          <div className="px-4 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider flex shrink-0">
            Performance
          </div>
        )}
        <nav className={cn("flex-1 px-4 space-y-1 overflow-y-auto mb-2", !isSidebarOpen && "flex flex-col items-center px-2 py-4 space-y-2")}>
          <NavItem isSidebarOpen={isSidebarOpen} active={activeTab === 'dashboard'} onClick={() => { setActiveTab('dashboard'); if(window.innerWidth < 768) setIsSidebarOpen(false); }} icon={<LayoutDashboard size={18} />}>Dashboard</NavItem>
          <NavItem isSidebarOpen={isSidebarOpen} active={activeTab === 'analytics'} onClick={() => { setActiveTab('analytics'); if(window.innerWidth < 768) setIsSidebarOpen(false); }} icon={<PieChart size={18} />}>Analytics</NavItem>
          <NavItem isSidebarOpen={isSidebarOpen} active={activeTab === 'nps'} onClick={() => { setActiveTab('nps'); if(window.innerWidth < 768) setIsSidebarOpen(false); }} icon={<MessageSquareHeart size={18} />}>NPS</NavItem>
          
          <div className={cn("pt-4 pb-1", isSidebarOpen ? "block" : "hidden")}>
            <div className="px-2 text-xs font-semibold text-gray-400 uppercase tracking-wider flex">
              Operations
            </div>
          </div>
          {!isSidebarOpen && <div className="h-px bg-gray-200 w-8 my-2 rounded-full" />}
          
          <NavItem isSidebarOpen={isSidebarOpen} active={activeTab === 'users'} onClick={() => { setActiveTab('users'); if(window.innerWidth < 768) setIsSidebarOpen(false); }} icon={<Users size={18} />}>Users & Product</NavItem>
          <NavItem isSidebarOpen={isSidebarOpen} active={activeTab === 'workload'} onClick={() => { setActiveTab('workload'); if(window.innerWidth < 768) setIsSidebarOpen(false); }} icon={<Briefcase size={18} />}>CSM Workload</NavItem>
          <NavItem isSidebarOpen={isSidebarOpen} active={activeTab === 'churn'} onClick={() => { setActiveTab('churn'); if(window.innerWidth < 768) setIsSidebarOpen(false); }} icon={<AlertTriangle size={18} />}>Churn Risk</NavItem>
        </nav>

        <div className={cn("p-4 border-t border-gray-100", !isSidebarOpen && "px-2")}>
          <NavItem isSidebarOpen={isSidebarOpen} icon={<Settings size={18} />} onClick={() => {}}>Settings</NavItem>
          <NavItem isSidebarOpen={isSidebarOpen} icon={<HelpCircle size={18} />} onClick={() => {}}>Help</NavItem>
          <div className={cn("mt-4 flex items-center", isSidebarOpen ? "justify-between px-3 py-2" : "justify-center py-2")}>
            <div className="flex items-center gap-2 max-w-full overflow-hidden">
               <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-700 font-bold text-xs shrink-0">UO</div>
               {isSidebarOpen && (
                 <div className="flex flex-col min-w-0">
                   <span className="text-sm font-medium text-gray-900 leading-none truncate">Uchechukwu Onuoma</span>
                   <span className="text-xs text-gray-500 mt-1 truncate">CS Lead</span>
                 </div>
               )}
            </div>
          </div>
        </div>
      </div>


      {/* Main Content */}
      <div className="flex-1 overflow-auto bg-gray-50/30 relative flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 shrink-0 flex items-center justify-between px-4 md:px-8 bg-white border-b border-gray-100 sticky top-0 z-10">
          <div className="flex items-center gap-3">
             <button onClick={() => setIsSidebarOpen(true)} className="md:hidden text-gray-500 hover:text-gray-700">
               <Menu size={24} />
             </button>
             <div className="relative w-40 md:w-64 hidden sm:flex">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                </div>
                <input type="text" placeholder="Search accounts..." className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-1.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
             </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4 text-sm font-medium text-gray-600">
             <div className="px-2 md:px-3 py-1.5 border border-gray-200 rounded-lg bg-gray-50 whitespace-nowrap text-xs md:text-sm">This Month</div>
             <button className="px-2 md:px-3 py-1.5 border border-gray-200 rounded-lg flex items-center gap-2 hover:bg-gray-50 text-xs md:text-sm whitespace-nowrap">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hidden sm:block"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
               <span>Export</span>
             </button>
          </div>
        </header>

        {/* Tab Content */}
        <main className="p-4 md:p-8 flex-1">
           {activeTab === 'dashboard' && <DashboardPreview />}
           {activeTab === 'analytics' && <AnalyticsView />}
           {activeTab === 'nps' && <NpsView />}
           {activeTab === 'users' && <UsersAndProductView />}
           {activeTab === 'workload' && <CsmWorkloadView />}
           {activeTab === 'churn' && <ChurnRiskView />}
        </main>
      </div>

      {/* Chatbot Widget Container */}
      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex flex-col items-end">
         {isChatOpen && (
            <div className="mb-4 w-full sm:w-[360px] md:w-[400px] h-[500px] max-h-[calc(100vh-120px)] shadow-2xl rounded-2xl overflow-hidden animate-in slide-in-from-bottom-5">
               <AssistantView onClose={() => setIsChatOpen(false)} />
            </div>
         )}
         <button 
            onClick={() => setIsChatOpen(!isChatOpen)}
            className="w-12 h-12 md:w-14 md:h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary/90 transition-transform active:scale-95"
         >
            {isChatOpen ? <X size={24} /> : <MessageSquare size={24} />}
         </button>
      </div>
    </div>
  );
}

function NavItem({ children, icon, active, onClick, isSidebarOpen = true }: { children: React.ReactNode, icon: React.ReactNode, active?: boolean, onClick: () => void, isSidebarOpen?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center rounded-lg text-sm font-medium transition-colors cursor-pointer",
        isSidebarOpen ? "w-full gap-3 px-3 py-2" : "justify-center p-2.5 w-10 h-10 mb-2",
        active ? "bg-white text-primary shadow-sm border border-gray-100" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
      )}
      title={!isSidebarOpen && typeof children === 'string' ? children : undefined}
    >
      <span className={cn(active ? "text-primary" : "text-gray-400")}>{icon}</span>
      {isSidebarOpen && <span className="truncate">{children}</span>}
    </button>
  );
}
