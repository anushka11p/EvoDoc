import React, { useState, useMemo } from 'react';
import { Search, Filter, Eye, Edit, Trash2 } from 'lucide-react';
import { appointments, patients, doctors } from '../../data/mockData';

const StatusBadge = ({ status }) => {
  const styles = {
    Scheduled: 'bg-blue-50 text-blue-700 border-blue-200',
    Completed: 'bg-green-50 text-green-700 border-green-200',
    Cancelled: 'bg-slate-50 text-slate-700 border-slate-200',
  };
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[status]}`}>
      {status}
    </span>
  );
};

export default function AppointmentsList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [doctorFilter, setDoctorFilter] = useState('');

  // Enrich appointments with patient and doctor details
  const enrichedAppointments = useMemo(() => {
    return appointments.map(apt => {
      const patient = patients.find(p => p.id === apt.patientId);
      const doctor = doctors.find(d => d.id === apt.doctorId);
      return {
        ...apt,
        patientName: patient?.name || 'Unknown',
        doctorName: doctor?.name || 'Unknown'
      };
    }).filter(apt => {
      const matchesSearch = apt.patientName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter ? apt.status === statusFilter : true;
      const matchesDate = dateFilter ? apt.date === dateFilter : true;
      const matchesDoctor = doctorFilter ? apt.doctorId === doctorFilter : true;
      return matchesSearch && matchesStatus && matchesDate && matchesDoctor;
    });
  }, [searchTerm, statusFilter, dateFilter, doctorFilter]);

  return (
    <div className="p-8">
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Appointments Directory</h1>
          <p className="text-[var(--color-text-muted)]">View and manage all patient schedules.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full md:w-64">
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
          
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="h-4 w-4 text-slate-400 mr-1 hidden md:block" />
            
            <input 
              type="date"
              className="clinical-input bg-white w-full md:w-36 text-sm"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />

            <select 
              className="clinical-input bg-white w-full md:w-40 text-sm"
              value={doctorFilter}
              onChange={(e) => setDoctorFilter(e.target.value)}
            >
              <option value="">All Doctors</option>
              {doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>

            <select 
              className="clinical-input bg-white w-full md:w-36 text-sm"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-[var(--color-border)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-[var(--color-border)] text-sm font-semibold text-slate-600 uppercase tracking-wider">
                <th className="px-6 py-4">Patient Name</th>
                <th className="px-6 py-4">Physician</th>
                <th className="px-6 py-4">Date & Time</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {enrichedAppointments.length > 0 ? (
                enrichedAppointments.map(apt => (
                  <tr key={apt.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4 font-medium text-[var(--color-secondary)]">{apt.patientName}</td>
                    <td className="px-6 py-4 text-sm">{apt.doctorName}</td>
                    <td className="px-6 py-4 text-sm">
                      <div className="font-medium text-[var(--color-secondary)]">{new Date(apt.date).toLocaleDateString()}</div>
                      <div className="text-slate-500">{apt.time}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-[var(--color-text-muted)]">{apt.type}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={apt.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 text-slate-400 hover:text-[var(--color-primary)] hover:bg-teal-50 rounded" title="View Details">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded" title="Edit Appointment">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded" title="Cancel Appointment">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center text-slate-500">
                    No appointments found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-[var(--color-border)] bg-slate-50 flex justify-between items-center text-sm text-slate-500">
          Showing {enrichedAppointments.length} results
        </div>
      </div>
    </div>
  );
}
