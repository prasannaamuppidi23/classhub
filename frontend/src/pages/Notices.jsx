import React, { useState } from 'react';
import { Bell, FileText, Calendar, Link as LinkIcon, Download } from 'lucide-react';

const Notices = () => {
  const [activeTab, setActiveTab] = useState('all');

  const notices = [
    { id: 1, type: 'Event', title: 'Tech Symposium 2026', content: 'Annual tech symposium is here. Register before Friday!', date: 'May 12, 2026', author: 'Computer Science Dept' },
    { id: 2, type: 'Deadline', title: 'Course Registration', content: 'Last date to register for next semester electives.', date: 'May 15, 2026', author: 'Registrar Office' },
    { id: 3, type: 'Assignment', title: 'OS Assignment 3 Solutions', content: 'I have uploaded my solutions for the OS assignment for reference. Hope it helps!', date: 'May 10, 2026', author: 'Alex (Student)', hasAttachment: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-slate-900">Notice Board & Hub</h1>
        <button className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-lg shadow-primary-500/30">
          + Post Notice
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-slate-200 pb-px">
        {['all', 'Event', 'Deadline', 'Assignment'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors capitalize ${
              activeTab === tab 
                ? 'border-primary-500 text-primary-600' 
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        {notices.filter(n => activeTab === 'all' || n.type === activeTab).map(notice => (
          <div key={notice.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
              <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                notice.type === 'Event' ? 'bg-purple-100 text-purple-700' :
                notice.type === 'Deadline' ? 'bg-red-100 text-red-700' :
                'bg-blue-100 text-blue-700'
              }`}>
                {notice.type}
              </span>
              <span className="text-xs text-slate-400 flex items-center"><Calendar className="w-3 h-3 mr-1"/> {notice.date}</span>
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 mb-2">{notice.title}</h3>
            <p className="text-slate-600 mb-6 flex-1 text-sm line-clamp-3">{notice.content}</p>
            
            <div className="mt-auto pt-4 border-t border-slate-100 flex justify-between items-center">
              <span className="text-sm font-medium text-slate-500">By {notice.author}</span>
              {notice.hasAttachment && (
                <button className="text-primary-600 hover:bg-primary-50 p-2 rounded-lg transition-colors" title="Download Attachment">
                  <Download className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notices;
