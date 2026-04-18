import React, { useState } from 'react';
import { CalendarCheck, CheckCircle2, User, Clock, CalendarIcon } from 'lucide-react';
import { patients, doctors, appointments } from '../../data/mockData';

export default function AppointmentBooking() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const newApt = {
      id: `a${Date.now()}`,
      patientId: formData.get('patient'),
      doctorId: formData.get('doctor'),
      date: formData.get('date'),
      time: formData.get('time'),
      type: formData.get('type'),
      status: 'Scheduled',
      notes: formData.get('notes')
    };

    appointments.push(newApt);

    e.target.reset();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Book Appointment</h1>
        <p className="text-[var(--color-text-muted)]">Schedule a new consultation or follow-up for a patient.</p>
      </div>

      {submitted && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-800 rounded-md flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-green-600" />
          <p className="font-medium">Appointment confirmed successfully.</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-sm border border-[var(--color-border)]">
        
        {/* Patient Selection */}
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="patient">Select Patient *</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-4 w-4 text-slate-400" />
            </div>
            <select required id="patient" name="patient" className="clinical-input pl-10 bg-white">
              <option value="">Search or select an existing patient...</option>
              {patients.map(p => (
                <option key={p.id} value={p.id}>{p.name} (DOB: {p.dob})</option>
              ))}
            </select>
          </div>
        </div>

        {/* Doctor Selection */}
        <div>
          <label className="block text-sm font-medium mb-1">Select Physician *</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {doctors.map(d => (
              <label key={d.id} className="cursor-pointer">
                <input type="radio" name="doctor" value={d.id} className="peer sr-only" required />
                <div className="border border-[var(--color-border)] rounded-md p-4 peer-checked:border-[var(--color-primary)] peer-checked:ring-1 peer-checked:ring-[var(--color-primary)] peer-checked:bg-[var(--color-primary)]/5 hover:border-[var(--color-primary)]/50 transition-all">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-semibold text-sm">{d.name}</p>
                    <div className="flex items-center gap-1">
                      <span className={`w-2.5 h-2.5 rounded-full ${d.available ? 'bg-green-500' : 'bg-slate-300'}`}></span>
                    </div>
                  </div>
                  <p className="text-xs text-[var(--color-text-muted)]">{d.specialization}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="date">Date *</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <CalendarIcon className="h-4 w-4 text-slate-400" />
              </div>
              <input required type="date" id="date" name="date" className="clinical-input pl-10" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="time">Time Segment *</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Clock className="h-4 w-4 text-slate-400" />
              </div>
              <select required id="time" name="time" className="clinical-input pl-10 bg-white">
                <option value="">Select available slot...</option>
                <option>09:00 AM - 09:30 AM</option>
                <option>09:30 AM - 10:00 AM</option>
                <option>10:00 AM - 10:30 AM</option>
                <option>11:00 AM - 11:30 AM</option>
                <option>02:00 PM - 02:30 PM</option>
                <option>03:30 PM - 04:00 PM</option>
              </select>
            </div>
          </div>
        </div>

        {/* Appointment Type */}
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="type">Appointment Type *</label>
          <select required id="type" name="type" className="clinical-input bg-white">
            <option value="">Select type...</option>
            <option>New Consultation</option>
            <option>Follow-up</option>
            <option>Routine Checkup</option>
            <option>Emergency</option>
          </select>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="notes">Clinical Notes</label>
          <textarea id="notes" name="notes" rows="3" className="clinical-input" placeholder="Reason for visit, specific symptoms to note before consultation..."></textarea>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-4 border-t border-[var(--color-border)] pt-6 mt-6">
          <button type="button" className="clinical-button-secondary">Reset Form</button>
          <button type="submit" className="clinical-button flex items-center gap-2">
            <CalendarCheck className="w-4 h-4" />
            Confirm Booking
          </button>
        </div>

      </form>
    </div>
  );
}
