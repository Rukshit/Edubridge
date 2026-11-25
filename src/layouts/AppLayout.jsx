import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '../components/navigation/Sidebar';
import { Header } from '../components/navigation/Header';
import { DemoNoticeBanner } from '../components/ui/DemoNotice';

export function AppLayout() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased">
      {/* Demo notice persistent top banner */}
      <DemoNoticeBanner />

      <div className="flex-1 flex w-full">
        {/* Responsive Sidebar */}
        <Sidebar isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />

        {/* Content area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
          <Header setIsMobileOpen={setIsMobileOpen} />

          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            <Outlet key={location.pathname} />
          </main>
        </div>
      </div>
    </div>
  );
}
