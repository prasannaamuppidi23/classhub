import React, { useState, useEffect } from 'react';
import { CheckCircle, AlertCircle, AlertTriangle } from 'lucide-react';
import api from '../api';

const Attendance = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await api.get('/attendance/my-attendance');
        setAttendanceData(res.data);
      } catch (err) {
        console.error('Failed to fetch attendance', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAttendance();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-slate-900">Attendance Tracker</h1>
        <div className="p-8 text-center text-slate-500">Loading attendance...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Attendance Tracker</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {attendanceData.length === 0 ? (
          <div className="col-span-full p-8 text-center text-slate-500 bg-white rounded-2xl border border-slate-100 shadow-sm">
            No attendance records found.
          </div>
        ) : (
          attendanceData.map((item) => {
            const percentage = item.totalClasses === 0 ? 0 : ((item.attendedClasses / item.totalClasses) * 100).toFixed(1);
            const isGood = percentage >= 75;

            return (
              <div key={item._id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow relative overflow-hidden">
                <div className={`absolute top-0 left-0 w-full h-1.5 ${isGood ? 'bg-primary-500' : 'bg-orange-500'}`} />
                
                <h3 className="text-xl font-bold text-slate-800 mb-4">{item.subject}</h3>
                
                <div className="flex justify-between items-end mb-2">
                  <span className="text-4xl font-bold text-slate-900">{percentage}%</span>
                  <span className="text-sm text-slate-500 mb-1">{item.attendedClasses} / {item.totalClasses} Classes</span>
              </div>
              
              <div className="w-full bg-slate-100 rounded-full h-2.5 mb-6">
                <div 
                  className={`h-2.5 rounded-full ${isGood ? 'bg-primary-500' : 'bg-orange-500'}`} 
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <div className={`p-4 rounded-xl text-sm flex items-start space-x-3 ${item.suggestion.status === 'good' ? 'bg-primary-50 text-primary-800' : 'bg-orange-50 text-orange-800'}`}>
                {item.suggestion.status === 'good' ? (
                  <CheckCircle className="w-5 h-5 flex-shrink-0 text-primary-500" />
                ) : (
                  <AlertTriangle className="w-5 h-5 flex-shrink-0 text-orange-500" />
                )}
                <span>{item.suggestion.message}</span>
              </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Attendance;
