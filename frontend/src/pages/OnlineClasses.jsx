import React, { useState } from 'react';
import { Video, Calendar, Clock, User, Users, PlayCircle, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const OnlineClasses = () => {
  // Assume a user context or props provides role. Hardcoding for UI demo
  const [role] = useState('student'); // 'student' or 'coordinator'

  const [liveClasses] = useState([
    { id: 1, subject: 'Database Systems', professor: 'Prof. Johnson', time: '11:00 AM - 12:30 PM', studentsJoined: 45, isLive: true, link: '#' }
  ]);

  const [scheduledClasses] = useState([
    { id: 2, subject: 'Advanced Algorithms', professor: 'Dr. Smith', date: 'Tomorrow', time: '09:00 AM - 10:30 AM', link: '#' },
    { id: 3, subject: 'Software Engineering', professor: 'Dr. Lee', date: 'Friday', time: '02:00 PM - 03:30 PM', link: '#' }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center">
            <Video className="w-8 h-8 mr-3 text-primary-500" /> Online Classes
          </h1>
          <p className="text-slate-500 mt-1">Join your live sessions and manage upcoming virtual classes.</p>
        </div>
        {role === 'coordinator' && (
          <button className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-lg shadow-primary-500/30 flex items-center">
            <Plus className="w-5 h-5 mr-1" /> Schedule Class
          </button>
        )}
      </div>

      {/* Live Now Section */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500 opacity-20 blur-[80px] rounded-full pointer-events-none" />
        
        <h2 className="text-xl font-semibold mb-6 flex items-center text-red-400">
          <span className="relative flex h-3 w-3 mr-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
          Live Now
        </h2>

        {liveClasses.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
            {liveClasses.map(cls => (
              <div key={cls.id} className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-white">{cls.subject}</h3>
                  <span className="bg-red-500/20 text-red-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Ongoing</span>
                </div>
                
                <div className="space-y-2 mb-6">
                  <p className="flex items-center text-slate-300"><User className="w-4 h-4 mr-2" /> {cls.professor}</p>
                  <p className="flex items-center text-slate-300"><Clock className="w-4 h-4 mr-2" /> {cls.time}</p>
                  <p className="flex items-center text-slate-300"><Users className="w-4 h-4 mr-2" /> {cls.studentsJoined} students joined</p>
                </div>
                
                <button className="w-full bg-primary-500 hover:bg-primary-600 text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center">
                  <PlayCircle className="w-5 h-5 mr-2" /> Join Meeting (Zoom)
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-400 italic relative z-10">No live classes going on right now.</p>
        )}
      </div>

      {/* Upcoming Section */}
      <h2 className="text-xl font-semibold text-slate-800 pt-4 flex items-center">
        <Calendar className="w-5 h-5 mr-2 text-slate-500" /> Upcoming Scheduled Classes
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {scheduledClasses.map((cls, idx) => (
          <motion.div 
            key={cls.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
          >
            <h3 className="text-xl font-bold text-slate-900 mb-2">{cls.subject}</h3>
            <div className="flex flex-col space-y-2 text-slate-600 text-sm mb-4">
              <span className="flex items-center"><User className="w-4 h-4 mr-2" /> {cls.professor}</span>
              <span className="flex items-center"><Calendar className="w-4 h-4 mr-2" /> {cls.date}</span>
              <span className="flex items-center"><Clock className="w-4 h-4 mr-2" /> {cls.time}</span>
            </div>
            {role === 'coordinator' ? (
              <div className="flex space-x-3 mt-4">
                <button className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 rounded-lg font-medium transition-colors text-sm">Edit</button>
                <button className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 py-2 rounded-lg font-medium transition-colors flex items-center justify-center text-sm">
                  <Video className="w-4 h-4 mr-1.5" /> Start Early
                </button>
              </div>
            ) : (
              <button className="w-full bg-slate-50 text-slate-400 py-2 rounded-lg font-medium cursor-not-allowed text-sm mt-4">
                Link will be available at {cls.time.split(' - ')[0]}
              </button>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default OnlineClasses;
