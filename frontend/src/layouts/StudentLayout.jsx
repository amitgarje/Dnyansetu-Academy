import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import {
  LayoutDashboard, BookOpen, Video, FileText, ClipboardList,
  CreditCard, UserCircle, LogOut, Bell, Menu, X, ChevronRight,
  GraduationCap
} from 'lucide-react';

const navItems = [
  { path: '/student/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/student/courses',   icon: BookOpen,        label: 'My Courses' },
  { path: '/student/lectures',  icon: Video,           label: 'Lectures' },
  { path: '/student/notes',     icon: FileText,        label: 'Notes' },
  { path: '/student/tests',     icon: ClipboardList,   label: 'Tests' },
  { path: '/student/payments',  icon: CreditCard,      label: 'Payments' },
  { path: '/student/profile',   icon: UserCircle,      label: 'Profile' },
];

const mobileNavItems = [
  { path: '/student/dashboard', icon: LayoutDashboard, label: 'Home' },
  { path: '/student/courses',   icon: BookOpen,        label: 'Courses' },
  { path: '/student/lectures',  icon: Video,           label: 'Lectures' },
  { path: '/student/tests',     icon: ClipboardList,   label: 'Tests' },
  { path: '/student/profile',   icon: UserCircle,      label: 'Profile' },
];

const StudentLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const currentUser = authService.getCurrentUser();
  const fullName = currentUser?.fullName || 'Student';
  const initials = fullName
    .split(' ')
    .filter(Boolean)
    .map(w => w[0].toUpperCase())
    .join('')
    .slice(0, 2);

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">

      {/* ─── SIDEBAR OVERLAY (Mobile) ─── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ─── SIDEBAR ─── */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-brand-blue z-40 flex flex-col
          transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-auto
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-brand-gold rounded-lg flex items-center justify-center flex-shrink-0">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-tight">Dnyansetu</p>
              <p className="text-blue-300 text-xs">Academy</p>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-white/70 hover:text-white p-1 rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Student Chip */}
        <div className="mx-4 mt-4 mb-2 bg-white/10 rounded-xl p-3 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-gold flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-white font-semibold text-sm truncate">{fullName}</p>
            <p className="text-blue-300 text-xs truncate">Student</p>
          </div>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 px-3 py-3 space-y-1 overflow-y-auto">
          {navItems.map(({ path, icon: Icon, label }) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
                ${isActive
                  ? 'bg-brand-gold text-white shadow-lg shadow-brand-gold/30'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={`w-4.5 h-4.5 flex-shrink-0 ${isActive ? 'text-white' : 'text-blue-300 group-hover:text-white'}`} />
                  <span className="flex-1">{label}</span>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 opacity-70" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="px-3 pb-5 border-t border-white/10 pt-3">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-blue-200 hover:bg-red-500/20 hover:text-red-300 transition-all duration-200"
          >
            <LogOut className="w-4.5 h-4.5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* ─── MAIN AREA ─── */}
      <div className="flex-1 flex flex-col min-w-0 lg:ml-0">

        {/* ─── TOP NAVBAR ─── */}
        <header className="sticky top-0 z-20 bg-white border-b border-gray-200 shadow-sm">
          <div className="flex items-center justify-between px-4 sm:px-6 h-16">
            {/* Left: Hamburger + Logo (mobile) */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="lg:hidden flex items-center gap-2">
                <div className="w-7 h-7 bg-brand-blue rounded-md flex items-center justify-center">
                  <GraduationCap className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-brand-blue text-sm">Dnyansetu</span>
              </div>
              {/* Desktop breadcrumb placeholder */}
              <div className="hidden lg:block">
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Student Portal</p>
              </div>
            </div>

            {/* Right: Notification + Avatar */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Notification Bell */}
              <button className="relative p-2 rounded-xl text-gray-500 hover:bg-gray-100 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
              </button>

              {/* Profile */}
              <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
                <div className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center text-white font-bold text-xs ring-2 ring-brand-gold/30">
                  {initials}
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-semibold text-gray-800 leading-tight">{fullName}</p>
                  <p className="text-xs text-gray-400 leading-tight">Student</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* ─── PAGE CONTENT ─── */}
        <main className="flex-1 overflow-y-auto pb-20 lg:pb-6">
          <Outlet />
        </main>

        {/* ─── MOBILE BOTTOM NAV ─── */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-20 bg-white border-t border-gray-200 shadow-lg">
          <div className="flex items-center justify-around px-2 py-1 safe-area-pb">
            {mobileNavItems.map(({ path, icon: Icon, label }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all duration-200 min-w-0
                  ${isActive ? 'text-brand-blue' : 'text-gray-400'}`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className={`p-1.5 rounded-lg transition-colors ${isActive ? 'bg-brand-blue/10' : ''}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium truncate">{label}</span>
                    {isActive && <div className="w-1 h-1 rounded-full bg-brand-blue" />}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
};

export default StudentLayout;
