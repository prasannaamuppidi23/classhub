import React, { useState, useEffect } from 'react';
import { Clock, MapPin, Video, AlertCircle, GraduationCap, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import api from '../api';

const Dashboard = () => {
  const { user } = useAuth();
  const [todaysClasses, setTodaysClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  const isCoordinator = user?.role === 'coordinator';

  useEffect(() => {
    const fetchToday = async () => {
      try {
        // /today auto-filters by student section or coordinator's teaching schedule
        const res = await api.get('/timetable/today');
        setTodaysClasses(res.data);
      } catch (err) {
        console.error('Failed to fetch classes', err);
      } finally {
        setLoading(false);
      }
    };
    fetchToday();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Welcome back, {user?.name || 'User'}! 👋</h1>
          <p className="text-slate-500 mt-1">Here is your schedule for today, {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
          {!isCoordinator && user?.section && (
            <p className="text-sm text-slate-400 mt-0.5 flex items-center">
              <GraduationCap className="w-3.5 h-3.5 mr-1" />
              Section {user.section}
            </p>
          )}
          {isCoordinator && (
            <p className="text-sm text-slate-400 mt-0.5 flex items-center">
              <BookOpen className="w-3.5 h-3.5 mr-1" />
              Coordinator
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule Column */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold text-slate-800 flex items-center">
            <Clock className="w-5 h-5 mr-2 text-primary-500" />
            {isCoordinator ? "Today's Teaching Schedule" : "Today's Classes"}
          </h2>
          
          {loading ? (
            <div className="p-6 text-center text-slate-500">
              <div className="inline-block w-6 h-6 border-3 border-primary-200 border-t-primary-600 rounded-full animate-spin mb-2"></div>
              <p>Loading schedule...</p>
            </div>
          ) : todaysClasses.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">No Classes Scheduled</h3>
              <p className="text-slate-500">Enjoy your free time!</p>
            </div>
          ) : (
            todaysClasses.map((cls, idx) => (
              <motion.div 
                key={cls._id || cls.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1.5 h-full bg-primary-500 rounded-l-2xl" />
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{cls.subject}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{cls.professor || 'TBA'}</p>
                    <div className="flex items-center space-x-4 mt-3 text-sm text-slate-500">
                      <span className="flex items-center bg-slate-50 px-3 py-1 rounded-full">
                        <Clock className="w-4 h-4 mr-1.5 text-slate-400" /> {cls.timeSlot || cls.time}
                      </span>
                      <span className="flex items-center bg-slate-50 px-3 py-1 rounded-full">
                        {cls.isOnline ? <Video className="w-4 h-4 mr-1.5 text-blue-400" /> : <MapPin className="w-4 h-4 mr-1.5 text-red-400" />}
                        {cls.venue}
                      </span>
                      {isCoordinator && cls.section && (
                        <span className="flex items-center bg-primary-50 px-3 py-1 rounded-full text-primary-700 text-xs font-medium">
                          {cls.section}
                        </span>
                      )}
                    </div>
                  </div>
                  {cls.isOnline && (
                    <button className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-4 py-2 rounded-lg font-medium text-sm transition-colors flex items-center">
                      <Video className="w-4 h-4 mr-2" /> Join Class
                    </button>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Quick Stats Column */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl p-6 text-white shadow-lg shadow-primary-500/30">
            <h3 className="text-primary-100 font-medium mb-1">Overall Attendance</h3>
            <div className="text-4xl font-bold mb-4">82.5%</div>
            <div className="bg-white/20 rounded-full h-2 mb-2 overflow-hidden">
              <div className="bg-white h-full rounded-full" style={{ width: '82.5%' }} />
            </div>
            <p className="text-sm text-primary-100 flex items-center mt-3">
              <AlertCircle className="w-4 h-4 mr-1" /> You can safely miss 2 classes.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-4">Upcoming Deadlines</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 mt-2 rounded-full bg-red-500 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-slate-900">Advanced Alg. Assignment</p>
                  <p className="text-xs text-slate-500 mt-0.5">Due in 2 days</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 mt-2 rounded-full bg-orange-500 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-slate-900">Database Project Phase 1</p>
                  <p className="text-xs text-slate-500 mt-0.5">Due next week</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
