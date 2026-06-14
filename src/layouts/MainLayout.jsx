import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const MainLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex w-screen h-screen overflow-hidden bg-slate-50 dark:bg-slate-950 font-sans">
      {/* Sidebar navigation */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        toggleSidebar={() => setIsSidebarOpen(false)} 
      />

      {/* Main app panel */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Top bar search and profile context */}
        <Navbar 
          toggleSidebar={() => setIsSidebarOpen(prev => !prev)} 
        />

        {/* Scrollable contents slot */}
        <main className="flex-1 overflow-y-auto px-6 py-6 bg-slate-50/50 dark:bg-slate-950/30">
          <div className="max-w-[1440px] mx-auto space-y-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
