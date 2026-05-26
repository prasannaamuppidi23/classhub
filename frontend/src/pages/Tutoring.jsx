import React, { useState } from 'react';
import { MessageSquare, Clock, User, CheckCircle } from 'lucide-react';

const Tutoring = () => {
  const [requests] = useState([
    { id: 1, topic: 'Understanding B-Trees', description: 'I am struggling with B-Trees insertion and deletion. Anyone free to explain?', requester: 'Sarah (Year 2)', status: 'Open', time: '2 hours ago' },
    { id: 2, type: 'Deadline', topic: 'React Context API', description: 'Need help setting up global state for my project using Context.', requester: 'Mike (Year 3)', status: 'Accepted', time: '5 hours ago', acceptedBy: 'Alex' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Peer Tutoring Board</h1>
          <p className="text-slate-500 mt-1">Help others, or get help with your studies.</p>
        </div>
        <button className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-lg shadow-primary-500/30">
          Request Help
        </button>
      </div>

      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">
        <div className="space-y-4">
          {requests.map(req => (
            <div key={req.id} className="p-6 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-xl font-bold text-slate-900">{req.topic}</h3>
                  <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${
                    req.status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {req.status}
                  </span>
                </div>
                <p className="text-slate-600 mb-3">{req.description}</p>
                <div className="flex items-center space-x-4 text-sm text-slate-500">
                  <span className="flex items-center"><User className="w-4 h-4 mr-1"/> {req.requester}</span>
                  <span className="flex items-center"><Clock className="w-4 h-4 mr-1"/> {req.time}</span>
                </div>
              </div>

              <div className="flex items-center md:justify-end">
                {req.status === 'Open' ? (
                  <button className="flex items-center justify-center bg-white border-2 border-primary-500 text-primary-600 hover:bg-primary-50 px-6 py-2.5 rounded-xl font-bold transition-colors w-full md:w-auto">
                    Offer Help
                  </button>
                ) : (
                  <div className="flex items-center text-sm font-medium text-slate-600 bg-white px-4 py-2.5 rounded-xl border border-slate-200">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                    Accepted by {req.acceptedBy}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tutoring;
