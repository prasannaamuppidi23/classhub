import React, { useState } from 'react';
import { Compass, Users, Code, Activity, Music, Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Clubs = () => {
  const [clubs] = useState([
    {
      id: 1,
      name: 'Tech & Code Club',
      category: 'Academic',
      icon: Code,
      members: 124,
      description: 'Join us to build open-source projects, practice LeetCode, and attend hackathons.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 2,
      name: 'Sports & Athletics',
      category: 'Extracurricular',
      icon: Activity,
      members: 310,
      description: 'Intramural leagues, fitness workshops, and inter-college sporting events.',
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 3,
      name: 'Music & Arts Society',
      category: 'Cultural',
      icon: Music,
      members: 85,
      description: 'Express your creativity through jam sessions, art exhibitions, and theatre.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 4,
      name: 'Entrepreneurship Cell',
      category: 'Professional',
      icon: Star,
      members: 62,
      description: 'Incubate your startup ideas with mentorship from alumni and industry experts.',
      color: 'from-emerald-500 to-teal-500'
    }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center">
            <Compass className="w-8 h-8 mr-3 text-primary-500" /> College Clubs & Societies
          </h1>
          <p className="text-slate-500 mt-1">Discover communities, grow your skills, and get involved.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 pt-4">
        {clubs.map((club, idx) => {
          const Icon = club.icon;
          return (
            <motion.div
              key={club.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-xl transition-all group flex flex-col h-full"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${club.color} flex items-center justify-center text-white shadow-lg`}>
                  <Icon className="w-7 h-7" />
                </div>
                <span className="bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {club.category}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-2">{club.name}</h3>
              <p className="text-slate-600 mb-6 text-sm flex-1">{club.description}</p>
              
              <div className="pt-4 border-t border-slate-100 flex justify-between items-center mt-auto">
                <div className="flex items-center text-sm font-medium text-slate-500">
                  <Users className="w-4 h-4 mr-1.5" />
                  {club.members} Members
                </div>
                <button className="flex items-center text-sm font-bold text-primary-600 group-hover:text-primary-700 transition-colors">
                  View Details <ArrowRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Clubs;
