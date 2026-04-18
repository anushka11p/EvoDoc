import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Stethoscope, UserPlus, CalendarPlus, CalendarDays, LayoutDashboard, Users, Menu, X } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cx(...args) {
  return twMerge(clsx(args));
}

const NavItem = ({ to, icon: Icon, children, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      cx(
        'flex items-center gap-3 px-4 py-3 rounded-md transition-colors font-display text-sm font-medium',
        isActive
          ? 'bg-[#0D5C63] text-white'
          : 'text-slate-300 hover:bg-[#167a83]/50 hover:text-white'
      )
    }
  >
    <Icon className="w-5 h-5" />
    <span>{children}</span>
  </NavLink>
);

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden">
      
      {/* Mobile Top Header */}
      <div className="md:hidden fixed top-0 w-full bg-[#1E293B] text-white z-50 flex items-center justify-between p-4 shadow-md">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-[#F59E0B] flex items-center justify-center shadow-inner">
            <Stethoscope className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold font-display tracking-wide">EvoDoc</h1>
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1 hover:bg-slate-700 rounded transition-colors text-white">
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar overlays and sliding transition */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden backdrop-blur-sm transition-opacity" 
          onClick={() => setSidebarOpen(false)} 
        />
      )}

      {/* Sidebar */}
      <aside className={cx(
        "w-64 bg-[#1E293B] text-white flex flex-col shadow-2xl z-40 shrink-0 h-full fixed md:relative transition-transform duration-300 ease-in-out md:translate-x-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="hidden md:flex p-6 items-center gap-3 border-b border-slate-700">
          <div className="w-8 h-8 rounded bg-[#F59E0B] flex items-center justify-center shadow-inner">
            <Stethoscope className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold font-display tracking-wide">EvoDoc</h1>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8 mt-16 md:mt-0">
          <div>
            <h2 className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Nurse & Reception</h2>
            <nav className="space-y-1">
              <NavItem to="/intake" icon={UserPlus} onClick={() => setSidebarOpen(false)}>Patient Intake</NavItem>
              <NavItem to="/book" icon={CalendarPlus} onClick={() => setSidebarOpen(false)}>Book Appointment</NavItem>
              <NavItem to="/appointments" icon={CalendarDays} onClick={() => setSidebarOpen(false)}>All Appointments</NavItem>
            </nav>
          </div>

          <div>
            <h2 className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Doctor Portal</h2>
            <nav className="space-y-1">
              <NavItem to="/doctor/dashboard" icon={LayoutDashboard} onClick={() => setSidebarOpen(false)}>Dashboard</NavItem>
              <NavItem to="/doctor/schedule" icon={CalendarDays} onClick={() => setSidebarOpen(false)}>My Schedule</NavItem>
              <NavItem to="/doctor/patient/p1" icon={Users} onClick={() => setSidebarOpen(false)}>Patient Details</NavItem>
            </nav>
          </div>
        </div>

        <div className="p-4 border-t border-slate-700 shrink-0">
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-8 h-8 rounded-full bg-[#0D5C63] flex items-center justify-center border border-slate-600 shrink-0">
              <span className="text-sm font-bold">SC</span>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">Dr. Sarah Chen</p>
              <p className="text-xs text-slate-400 truncate">Cardiology</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto bg-[#F8FAFC] pt-16 md:pt-0 w-full relative">
        <Outlet />
      </main>
    </div>
  );
}
