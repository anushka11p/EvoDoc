import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, Clock, ArrowRight } from 'lucide-react';
import { appointments, patients } from '../../data/mockData';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cx(...args) {
  return twMerge(clsx(args));
}

export default function DoctorAppointments() {
  const [tab, setTab] = useState('upcoming');
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const doctorAppointments = appointments
    .filter(a => a.doctorId === 'd1')
    .map(apt => {
      const patient = patients.find(p => p.id === apt.patientId);
      const isPast = new Date(apt.date) < new Date(new Date().toISOString().split('T')[0]) || apt.status === 'Completed';
      return { ...apt, patientName: patient?.name, isPast };
    })
    .filter(apt => apt.patientName?.toLowerCase().includes(searchTerm.toLowerCase()));

  const displayedAppointments = doctorAppointments.filter(apt => tab === 'upcoming' ? !apt.isPast : apt.isPast);

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--color-border)] pb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Schedule</h1>
          <p className="text-[var(--color-text-muted)]">Manage your upcoming consultations and review past visits.</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input 
            type="text" 
            className="clinical-input pl-10" 
            placeholder="Search patients..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="flex space-x-1 border-b border-slate-200 mb-6">
        <button
          onClick={() => setTab('upcoming')}
          className={cx(
            'px-6 py-3 font-semibold text-sm border-b-2 transition-colors',
            tab === 'upcoming' ? 'border-[var(--color-primary)] text-[var(--color-primary)] bg-teal-50/50' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
          )}
        >
          Upcoming Appointments
        </button>
        <button
          onClick={() => setTab('past')}
          className={cx(
            'px-6 py-3 font-semibold text-sm border-b-2 transition-colors',
            tab === 'past' ? 'border-[var(--color-primary)] text-[var(--color-primary)] bg-teal-50/50' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
          )}
        >
          Past Visits
        </button>
      </div>

      <div className="space-y-4">
        {displayedAppointments.length > 0 ? (
          displayedAppointments.map(apt => (
            <div 
              key={apt.id} 
              onClick={() => navigate(`/doctor/patient/${apt.patientId}`)}
              className="clinical-card p-0 hover:border-[var(--color-primary)] hover:shadow-md cursor-pointer transition-all group flex flex-col sm:flex-row border-l-4 border-l-[var(--color-secondary)]"
            >
              {/* Status / Time Column */}
              <div className="bg-slate-50 p-6 flex flex-col justify-center sm:w-48 shrink-0 border-b sm:border-b-0 sm:border-r border-[var(--color-border)]">
                <div className="flex items-center gap-2 mb-2 text-[var(--color-secondary)] font-semibold">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  {new Date(apt.date).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-2 text-[var(--color-text-muted)] text-sm">
                  <Clock className="w-4 h-4 text-slate-400" />
                  {apt.time}
                </div>
              </div>
              
              {/* Detail Column */}
              <div className="p-6 flex-1 flex flex-col sm:flex-row sm:items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold font-display group-hover:text-[var(--color-primary)] transition-colors">{apt.patientName}</h3>
                  <div className="flex gap-3 mt-2">
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs rounded-full font-medium">{apt.type}</span>
                    <span className={`px-2.5 py-1 text-xs rounded-full font-medium ${apt.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                      {apt.status}
                    </span>
                  </div>
                  {apt.notes && <p className="text-sm text-slate-500 mt-3 line-clamp-1 italic text-slate-400">"{apt.notes}"</p>}
                </div>
                <div className="mt-4 sm:mt-0">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-teal-50 w-10 h-10 rounded-full flex items-center justify-center">
                    <ArrowRight className="w-5 h-5 text-[var(--color-primary)]" />
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-16 bg-white rounded-lg border border-dashed border-slate-300">
            <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 font-medium">No {tab} appointments found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
