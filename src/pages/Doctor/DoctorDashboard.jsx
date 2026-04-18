import React from 'react';
import { Link } from 'react-router-dom';
import { Users, CalendarDays, BellPlus, Clock, Activity, ArrowRight } from 'lucide-react';
import { appointments, patients } from '../../data/mockData';

export default function DoctorDashboard() {
  const currentDate = new Date().toISOString().split('T')[0];
  const todaysAppointments = appointments.filter(a => a.doctorId === 'd1' && a.date === currentDate);
  // Simplistic week calculation for mock stats
  const weekAppointments = appointments.filter(a => a.doctorId === 'd1').length + 12; 

  const recentPatients = [
    { id: '1', name: 'Maria Gonzalez', action: 'Uploaded new lab results', time: '2 hours ago' },
    { id: '2', name: 'James Harrington', action: 'Requested prescription refill', time: '4 hours ago' }
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      {/* Header Profile */}
      <section className="bg-teal-50 text-[var(--color-secondary)] border border-teal-100 rounded-xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10 text-[var(--color-primary)] hidden sm:block">
          <Activity className="w-64 h-64" />
        </div>
        <div className="relative z-10 space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold font-display tracking-wide">Good Morning, Dr. Chen.</h1>
          <p className="text-slate-600 text-base md:text-lg">You have {todaysAppointments.length} appointments scheduled for today.</p>
        </div>
        <div className="relative z-10 flex gap-4 w-full md:w-auto mt-2 md:mt-0">
          <Link to="/doctor/schedule" className="w-full md:w-auto justify-center px-5 py-2.5 bg-[var(--color-primary)] text-white font-semibold rounded-md shadow hover:bg-[var(--color-primary-light)] transition-colors flex items-center gap-2">
            <CalendarDays className="w-4 h-4" /> View Schedule
          </Link>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="clinical-card p-6 flex flex-col justify-between">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">+4%</span>
          </div>
          <div>
            <p className="text-[var(--color-text-muted)] text-sm font-medium">Total Patients</p>
            <p className="text-3xl font-display font-bold text-[var(--color-secondary)] mt-1">1,248</p>
          </div>
        </div>
        <div className="clinical-card p-6 flex flex-col justify-between border-l-4 border-l-[var(--color-accent)]">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-amber-50 text-[var(--color-accent)] rounded-full flex items-center justify-center">
              <CalendarDays className="w-6 h-6" />
            </div>
          </div>
          <div>
            <p className="text-[var(--color-text-muted)] text-sm font-medium">Appointments Today</p>
            <p className="text-3xl font-display font-bold text-[var(--color-secondary)] mt-1">{todaysAppointments.length}</p>
          </div>
        </div>
        <div className="clinical-card p-6 flex flex-col justify-between">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-teal-50 text-[var(--color-primary)] rounded-full flex items-center justify-center">
              <Activity className="w-6 h-6" />
            </div>
          </div>
          <div>
            <p className="text-[var(--color-text-muted)] text-sm font-medium">Appointments This Week</p>
            <p className="text-3xl font-display font-bold text-[var(--color-secondary)] mt-1">{weekAppointments}</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <section className="lg:col-span-2 clinical-card">
          <div className="p-6 border-b border-[var(--color-border)] flex justify-between items-center bg-slate-50">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Clock className="w-5 h-5 text-[var(--color-text-muted)]" /> Recent Patient Activity
            </h2>
          </div>
          <div className="p-0">
            <ul className="divide-y divide-[var(--color-border)]">
              {recentPatients.map((act, idx) => (
                <li key={idx} className="p-6 hover:bg-slate-50 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-[var(--color-secondary)]">{act.name}</p>
                      <p className="text-sm text-[var(--color-text-muted)] mt-1">{act.action}</p>
                    </div>
                    <span className="text-xs text-slate-400 font-medium">{act.time}</span>
                  </div>
                </li>
              ))}
              <li className="p-4 text-center bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors group">
                <span className="text-sm font-semibold text-[var(--color-primary)] flex items-center justify-center gap-1">
                  View All Activity <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Alerts */}
        <section className="clinical-card border-t-4 border-t-red-500">
          <div className="p-6 border-b border-[var(--color-border)] flex justify-between items-center bg-slate-50">
            <h2 className="text-lg font-semibold flex items-center gap-2 text-red-700">
              <BellPlus className="w-5 h-5" /> Action Required
            </h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="p-4 bg-red-50 border border-red-100 rounded-md">
              <p className="text-sm font-semibold text-red-800">Critical Lab Result</p>
              <p className="text-xs text-red-600 mt-1">Review James Harrington's comprehensive metabolic panel.</p>
              <button className="mt-3 text-xs font-semibold bg-white border border-red-200 text-red-700 px-3 py-1.5 rounded hover:bg-red-50 transition">Review Now</button>
            </div>
            <div className="p-4 bg-amber-50 border border-amber-100 rounded-md">
              <p className="text-sm font-semibold text-amber-800">Pending Prescriptions</p>
              <p className="text-xs text-amber-700 mt-1">3 refill requests require authorization before 5 PM.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
