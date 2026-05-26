import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, MapPin, Video, User, Plus, Pencil, Trash2, X, Check, BookOpen, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import api from '../api';

const SECTIONS = [
  'CSE-A', 'CSE-B', 'CSE-C',
  'ECE-A', 'ECE-B',
  'EEE-A', 'EEE-B',
  'MECH-A', 'MECH-B',
  'CIVIL-A',
  'IT-A', 'IT-B'
];

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const TIME_SLOTS = [
  '09:00 AM - 10:00 AM',
  '10:00 AM - 11:00 AM',
  '11:15 AM - 12:15 PM',
  '12:15 PM - 01:15 PM',
  '02:00 PM - 03:00 PM',
  '03:00 PM - 04:00 PM',
  '04:00 PM - 05:00 PM',
];

const EMPTY_FORM = {
  section: '',
  day: 'Monday',
  timeSlot: TIME_SLOTS[0],
  subject: '',
  professor: '',
  venue: '',
  isOnline: false,
  onlineLink: '',
};

const sortSchedule = (data) => {
  return [...data].sort((a, b) => {
    const dayDiff = DAYS.indexOf(a.day) - DAYS.indexOf(b.day);
    if (dayDiff !== 0) return dayDiff;
    return TIME_SLOTS.indexOf(a.timeSlot) - TIME_SLOTS.indexOf(b.timeSlot);
  });
};

// ─── Class Card ────────────────────────────────
const ClassCard = ({ item, idx, canEdit, onEdit, onDelete, showDay }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -12 }}
    transition={{ delay: idx * 0.04 }}
    className="flex flex-col md:flex-row md:items-center p-5 rounded-2xl border bg-white border-slate-100 shadow-sm hover:shadow-md transition-shadow group"
  >
    <div className="md:w-1/5 font-semibold text-slate-700 mb-2 md:mb-0 text-sm">
      {showDay && <div className="text-xs text-primary-600 font-bold mb-0.5 uppercase tracking-wide">{item.day}</div>}
      {item.timeSlot}
    </div>
    <div className="md:w-2/5">
      <h3 className="text-lg font-bold text-slate-900">{item.subject}</h3>
      <div className="flex items-center text-sm text-slate-500 mt-1">
        <User className="w-4 h-4 mr-1" /> {item.professor || 'TBA'}
      </div>
    </div>
    <div className="md:w-1/5 mt-2 md:mt-0">
      <span className={`inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-semibold ${
        item.isOnline ? 'bg-blue-50 text-blue-700' : 'bg-primary-50 text-primary-700'
      }`}>
        {item.isOnline ? <Video className="w-3.5 h-3.5 mr-1.5" /> : <MapPin className="w-3.5 h-3.5 mr-1.5" />}
        {item.venue}
      </span>
    </div>
    {item.section && (
      <div className="md:w-auto mt-2 md:mt-0 md:ml-2">
        <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-600">
          {item.section}
        </span>
      </div>
    )}
    {canEdit && (
      <div className="flex items-center space-x-2 mt-3 md:mt-0 md:ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={() => onEdit(item)} className="p-2 rounded-xl hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors">
          <Pencil className="w-4 h-4" />
        </button>
        <button onClick={() => onDelete(item._id)} className="p-2 rounded-xl hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    )}
  </motion.div>
);

// ─── Modal Form ────────────────────────────────
const EntryModal = ({ isOpen, onClose, onSave, initialData, fixedSection }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initialData) {
      setForm({ ...EMPTY_FORM, ...initialData });
    } else {
      setForm({ ...EMPTY_FORM, section: fixedSection || '' });
    }
  }, [initialData, fixedSection, isOpen]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(form);
      onClose();
    } catch (err) {
      console.error('Save failed', err);
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
          onClick={e => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-6 border-b border-slate-100">
            <h3 className="text-xl font-bold text-slate-900">
              {initialData?._id ? 'Edit Class' : 'Add New Class'}
            </h3>
            <button onClick={onClose} className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Section */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Section</label>
              <select name="section" value={form.section} onChange={handleChange} required
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-primary-500 focus:border-primary-500 bg-white">
                <option value="" disabled>Select section</option>
                {SECTIONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            {/* Day + Time */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Day</label>
                <select name="day" value={form.day} onChange={handleChange} required
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-primary-500 focus:border-primary-500 bg-white">
                  {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Time Slot</label>
                <select name="timeSlot" value={form.timeSlot} onChange={handleChange} required
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-primary-500 focus:border-primary-500 bg-white">
                  {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            {/* Subject + Professor */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                <input type="text" name="subject" value={form.subject} onChange={handleChange} required placeholder="e.g. Data Structures"
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-primary-500 focus:border-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Professor</label>
                <input type="text" name="professor" value={form.professor} onChange={handleChange} placeholder="e.g. Dr. Smith"
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-primary-500 focus:border-primary-500" />
              </div>
            </div>

            {/* Venue */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Venue</label>
              <input type="text" name="venue" value={form.venue} onChange={handleChange} required placeholder="e.g. Room 301 / Online"
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-primary-500 focus:border-primary-500" />
            </div>

            {/* Online toggle */}
            <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
              <input type="checkbox" id="isOnline" name="isOnline" checked={form.isOnline} onChange={handleChange}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-slate-300 rounded" />
              <label htmlFor="isOnline" className="text-sm font-medium text-slate-700">This is an online class</label>
            </div>

            {form.isOnline && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Meeting Link</label>
                <input type="url" name="onlineLink" value={form.onlineLink} onChange={handleChange} placeholder="https://meet.google.com/..."
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-primary-500 focus:border-primary-500" />
              </div>
            )}

            {/* Submit */}
            <div className="flex justify-end space-x-3 pt-2">
              <button type="button" onClick={onClose}
                className="px-5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                Cancel
              </button>
              <button type="submit" disabled={saving}
                className="px-5 py-2.5 rounded-xl bg-primary-600 text-white text-sm font-bold hover:bg-primary-700 transition-colors disabled:opacity-50 flex items-center">
                <Check className="w-4 h-4 mr-1.5" />
                {saving ? 'Saving...' : initialData?._id ? 'Update' : 'Add Class'}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// ─── Timetable Grid ──────────────────────────────
const TimetableGrid = ({ schedule }) => {
  return (
    <div className="overflow-x-auto -mx-6 md:mx-0">
      <table className="w-full text-sm text-left text-slate-500 border-collapse min-w-[800px]">
        <thead className="text-xs text-slate-700 uppercase bg-slate-50 border-b border-slate-200">
          <tr>
            <th scope="col" className="px-6 py-4 font-bold border-r border-slate-200 bg-slate-100 sticky left-0 z-10 w-32">Time / Day</th>
            {DAYS.map(day => (
              <th key={day} scope="col" className="px-6 py-4 font-bold text-center border-r border-slate-200 w-40">{day}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {TIME_SLOTS.map((slot, idx) => (
            <tr key={slot} className="bg-white border-b border-slate-200 hover:bg-slate-50 transition-colors">
              <th scope="row" className="px-3 py-4 font-semibold text-slate-900 text-center border-r border-slate-200 bg-slate-50 sticky left-0 z-10 text-xs">
                {slot.replace(' - ', '\n')}
              </th>
              {DAYS.map(day => {
                const cls = schedule.find(c => c.day === day && c.timeSlot === slot);
                return (
                  <td key={`${day}-${slot}`} className="px-2 py-2 border-r border-slate-200 align-top h-28">
                    {cls ? (
                      <div className={`h-full flex flex-col justify-between p-2.5 rounded-xl border ${cls.isOnline ? 'bg-blue-50/70 border-blue-100' : 'bg-primary-50/70 border-primary-100'} shadow-sm hover:shadow-md transition-shadow`}>
                        <div>
                          <div className="font-bold text-slate-900 text-xs leading-tight mb-1">{cls.subject}</div>
                          <div className="text-[10px] text-slate-600 font-medium flex items-center">
                            <User className="w-3 h-3 mr-1" /> {cls.professor || 'TBA'}
                          </div>
                        </div>
                        <div className={`mt-2 flex items-center w-fit px-1.5 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider ${cls.isOnline ? 'bg-blue-100 text-blue-700' : 'bg-primary-100 text-primary-700'}`}>
                          {cls.isOnline ? <Video className="w-2.5 h-2.5 mr-1" /> : <MapPin className="w-2.5 h-2.5 mr-1" />}
                          <span className="truncate max-w-[80px]">{cls.venue}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="h-full flex items-center justify-center opacity-40">
                        <span className="text-slate-300 text-xs italic">-</span>
                      </div>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// ─── Main Timetable Page ───────────────────────
const Timetable = () => {
  const { user } = useAuth();
  const isCoordinator = user?.role === 'coordinator';

  // Coordinator tabs
  const [activeTab, setActiveTab] = useState(isCoordinator ? 'teaching' : 'my-section');
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [selectedSection, setSelectedSection] = useState(SECTIONS[0]);
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);

  // Confirmation dialog
  const [deleteId, setDeleteId] = useState(null);

  // ── Fetch data ──
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        let res;

        if (isCoordinator && activeTab === 'teaching') {
          // Coordinator's own classes they teach
          res = await api.get('/timetable/teaching');
        } else if (isCoordinator && activeTab === 'manage') {
          // All classes for selected section
          res = await api.get(`/timetable?section=${selectedSection}`);
        } else {
          // Student: their section
          res = await api.get('/timetable/my-section');
        }

        // Filter by selected day on the client
        const filtered = selectedDay === 'All' ? res.data : res.data.filter(cls => cls.day === selectedDay);
        setSchedule(sortSchedule(filtered));
      } catch (err) {
        console.error('Failed to fetch timetable', err);
        setSchedule([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [selectedDay, activeTab, selectedSection, isCoordinator]);

  // ── CRUD handlers ──
  const handleSave = async (formData) => {
    if (formData._id) {
      await api.put(`/timetable/${formData._id}`, formData);
    } else {
      await api.post('/timetable', formData);
    }
    // Refresh
    refreshData();
  };

  const handleDelete = async (id) => {
    await api.delete(`/timetable/${id}`);
    setDeleteId(null);
    refreshData();
  };

  const refreshData = () => {
    // Trigger re-fetch by toggling a dependency
    setSelectedDay(d => d); // force re-render
    // Small hack: just re-run the effect
    const run = async () => {
      setLoading(true);
      try {
        let res;
        if (isCoordinator && activeTab === 'teaching') {
          res = await api.get('/timetable/teaching');
        } else if (isCoordinator && activeTab === 'manage') {
          res = await api.get(`/timetable?section=${selectedSection}`);
        } else {
          res = await api.get('/timetable/my-section');
        }
        setSchedule(sortSchedule(selectedDay === 'All' ? res.data : res.data.filter(cls => cls.day === selectedDay)));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    run();
  };

  const openAdd = () => {
    setEditingEntry(null);
    setModalOpen(true);
  };

  const openEdit = (entry) => {
    setEditingEntry(entry);
    setModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            {isCoordinator ? 'Timetable Management' : 'My Timetable'}
          </h1>
          {!isCoordinator && user?.section && (
            <p className="text-slate-500 mt-1 flex items-center">
              <GraduationCap className="w-4 h-4 mr-1.5" />
              Section: <span className="font-semibold text-primary-700 ml-1">{user.section}</span>
            </p>
          )}
        </div>

        {/* Coordinator: Add button */}
        {isCoordinator && activeTab === 'manage' && (
          <button onClick={openAdd}
            className="inline-flex items-center px-5 py-2.5 rounded-xl bg-primary-600 text-white text-sm font-bold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/20">
            <Plus className="w-4 h-4 mr-2" /> Add Class
          </button>
        )}
      </div>

      {/* Coordinator Tabs */}
      {isCoordinator && (
        <div className="flex space-x-2 bg-white rounded-2xl p-1.5 shadow-sm border border-slate-100 w-fit">
          <button
            onClick={() => setActiveTab('teaching')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'teaching'
                ? 'bg-primary-600 text-white shadow-md'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <BookOpen className="w-4 h-4 inline mr-1.5 -mt-0.5" />
            My Teaching Schedule
          </button>
          <button
            onClick={() => setActiveTab('manage')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'manage'
                ? 'bg-primary-600 text-white shadow-md'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <CalendarIcon className="w-4 h-4 inline mr-1.5 -mt-0.5" />
            Manage Sections
          </button>
        </div>
      )}

      {/* Section Selector (Coordinator manage tab) */}
      {isCoordinator && activeTab === 'manage' && (
        <div className="flex items-center space-x-3">
          <label className="text-sm font-medium text-slate-600">Section:</label>
          <select
            value={selectedSection}
            onChange={e => setSelectedSection(e.target.value)}
            className="px-4 py-2.5 border border-slate-300 rounded-xl text-sm font-medium focus:ring-primary-500 focus:border-primary-500 bg-white shadow-sm"
          >
            {SECTIONS.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      )}

      {/* Day Selector */}
      <div className="flex overflow-x-auto space-x-2 pb-2">
        {[...DAYS, 'All'].map(day => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-6 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${
              selectedDay === day 
                ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20 scale-105' 
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Schedule Grid */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">
        <h2 className="text-xl font-semibold text-slate-800 mb-6 flex items-center">
          <CalendarIcon className="w-5 h-5 mr-2 text-primary-500" />
          {isCoordinator && activeTab === 'teaching'
            ? `My Classes on ${selectedDay}`
            : isCoordinator && activeTab === 'manage'
              ? `${selectedSection} — ${selectedDay}`
              : `Schedule for ${selectedDay}`
          }
        </h2>
        
        <div className="space-y-3">
          {loading ? (
            <div className="p-8 text-center">
              <div className="inline-block w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mb-3"></div>
              <p className="text-slate-500">Loading schedule...</p>
            </div>
          ) : schedule.length === 0 ? (
            <div className="p-8 text-center text-slate-500 italic border border-dashed border-slate-200 rounded-2xl">
              <CalendarIcon className="w-10 h-10 mx-auto mb-3 text-slate-300" />
              <p className="font-medium">No classes scheduled for {selectedDay}.</p>
              {isCoordinator && activeTab === 'manage' && (
                <button onClick={openAdd} className="mt-3 text-primary-600 font-semibold hover:text-primary-700 text-sm">
                  + Add a class
                </button>
              )}
            </div>
          ) : selectedDay === 'All' ? (
            <TimetableGrid schedule={schedule} />
          ) : (
            <AnimatePresence mode="wait">
              {schedule.map((item, idx) => (
                <ClassCard
                  key={item._id || idx}
                  item={item}
                  idx={idx}
                  canEdit={isCoordinator && activeTab === 'manage'}
                  onEdit={openEdit}
                  onDelete={(id) => setDeleteId(id)}
                  showDay={selectedDay === 'All'}
                />
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      <EntryModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditingEntry(null); }}
        onSave={handleSave}
        initialData={editingEntry}
        fixedSection={isCoordinator && activeTab === 'manage' ? selectedSection : ''}
      />

      {/* Delete Confirmation */}
      <AnimatePresence>
        {deleteId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
            onClick={() => setDeleteId(null)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm text-center"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-7 h-7 text-red-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Delete this class?</h3>
              <p className="text-sm text-slate-500 mb-6">This action cannot be undone.</p>
              <div className="flex space-x-3">
                <button onClick={() => setDeleteId(null)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                  Cancel
                </button>
                <button onClick={() => handleDelete(deleteId)}
                  className="flex-1 py-2.5 rounded-xl bg-red-600 text-white text-sm font-bold hover:bg-red-700 transition-colors">
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Timetable;
