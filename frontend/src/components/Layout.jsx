import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Calendar, ClipboardCheck, Bell, Users, BookOpen, LogOut, Video, X, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const LiveClassNotification = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Simulate a live class starting in 5 seconds
    const timer = setTimeout(() => {
      setShow(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          className="fixed top-6 right-6 z-50 w-80 bg-white rounded-2xl shadow-2xl border border-blue-100 overflow-hidden"
        >
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-3 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
              </span>
              <span className="text-white font-bold text-sm tracking-wide">CLASS STARTING</span>
            </div>
            <button onClick={() => setShow(false)} className="text-blue-100 hover:text-white transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-5">
            <h4 className="text-lg font-bold text-slate-900 mb-1">Database Systems</h4>
            <p className="text-sm text-slate-500 mb-4">Prof. Johnson is starting the meeting now.</p>
            <Link to="/online-classes" onClick={() => setShow(false)}>
              <button className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold py-2.5 rounded-xl transition-colors flex items-center justify-center">
                <Video className="w-4 h-4 mr-2" /> Join Meeting
              </button>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const SidebarItem = ({ icon: Icon, label, to }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link to={to} className="block w-full">
      <motion.div 
        whileHover={{ x: 5 }}
        className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200
        ${isActive 
          ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30' 
          : 'text-slate-600 hover:bg-white hover:shadow-md'}`}
      >
        <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
        <span className="font-medium">{label}</span>
      </motion.div>
    </Link>
  );
};

const Layout = () => {
  const { logout } = useAuth();

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <LiveClassNotification />
      {/* Sidebar */}
      <aside className="w-64 bg-slate-50 border-r border-slate-200 hidden md:flex flex-col">
        <div className="p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/40">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-900">
              ClassHub
            </span>
          </div>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          <SidebarItem icon={Home} label="Dashboard" to="/" />
          <SidebarItem icon={Calendar} label="Timetable" to="/timetable" />
          <SidebarItem icon={Video} label="Online Classes" to="/online-classes" />
          <SidebarItem icon={ClipboardCheck} label="Attendance" to="/attendance" />
          <SidebarItem icon={Bell} label="Notice Board" to="/notices" />
          <SidebarItem icon={Users} label="Tutoring" to="/tutoring" />
          <SidebarItem icon={Compass} label="College Clubs" to="/clubs" />
        </nav>

        <div className="p-4 border-t border-slate-200">
          <button onClick={logout} className="flex items-center space-x-3 w-full px-4 py-3 rounded-xl text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-50/50 relative">
        {/* Decorative background blur */}
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-primary-100/50 to-transparent pointer-events-none" />
        
        <div className="p-8 max-w-7xl mx-auto relative z-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
