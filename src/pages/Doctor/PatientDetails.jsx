import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Stethoscope, Pill, ClipboardList, PenTool, Phone, Activity, User, AlertCircle, Save, CheckCircle2 } from 'lucide-react';
import { patients } from '../../data/mockData';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cx(...args) {
  return twMerge(clsx(args));
}

export default function PatientDetails() {
  const { id } = useParams();
  const patient = patients.find(p => p.id === id) || patients[0]; // fallback for mock
  
  const [tab, setTab] = useState('history');
  const [noteSaved, setNoteSaved] = useState(false);

  const handleSaveNote = (e) => {
    e.preventDefault();
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 3000);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <section className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border-l-4 border-l-[var(--color-primary)]">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center shadow-inner">
            <User className="w-10 h-10" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-display text-[var(--color-secondary)]">{patient.name}</h1>
            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-[var(--color-text-muted)] font-medium">
              <span className="flex items-center gap-1"><Activity className="w-4 h-4"/> {patient.age} yrs • {patient.gender} • Blood: {patient.bloodGroup}</span>
              <span className="flex items-center gap-1"><Phone className="w-4 h-4"/> {patient.contact}</span>
            </div>
            <div className="mt-2 text-xs text-slate-500 bg-slate-50 inline-block px-2 py-1 rounded">
              Emergency: {patient.emergencyContact}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="clinical-card overflow-hidden">
        {/* Tabs */}
        <div className="flex overflow-x-auto border-b border-[var(--color-border)] bg-slate-50">
          {[
            { id: 'history', label: 'Medical History', icon: ClipboardList },
            { id: 'meds', label: 'Medications & Allergies', icon: Pill },
            { id: 'notes', label: 'Past Visit Notes', icon: Stethoscope },
            { id: 'new_note', label: 'Add Clinical Note', icon: PenTool },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cx(
                'flex items-center gap-2 px-6 py-4 font-semibold text-sm transition-colors whitespace-nowrap border-b-2',
                tab === t.id 
                  ? 'border-[var(--color-primary)] bg-white text-[var(--color-primary)]' 
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-white/50'
              )}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-8">
          
          {tab === 'history' && (
            <div className="space-y-6 animate-in fade-in">
              <h2 className="text-xl font-bold font-display border-b pb-2">Medical History Summary</h2>
              <div className="bg-slate-50 p-4 rounded-md">
                <h3 className="font-semibold text-[var(--color-secondary)] mb-2 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[var(--color-accent)]" /> Chronic Conditions
                </h3>
                {patient.chronicConditions.length > 0 ? (
                  <ul className="list-disc list-inside text-slate-700 space-y-1">
                    {patient.chronicConditions.map((cond, i) => <li key={i}>{cond}</li>)}
                  </ul>
                ) : (
                  <p className="text-slate-500">None reported.</p>
                )}
              </div>
            </div>
          )}

          {tab === 'meds' && (
            <div className="space-y-8 animate-in fade-in">
              <div>
                <h2 className="text-xl font-bold font-display border-b pb-2 mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-red-500" /> Allergies
                </h2>
                <div className="flex flex-wrap gap-2">
                  {patient.allergies.map((allergy, i) => (
                    <span key={i} className="px-3 py-1 bg-red-50 text-red-700 border border-red-200 rounded-md font-medium text-sm">
                      {allergy}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h2 className="text-xl font-bold font-display border-b pb-2 mb-4">Current Medications</h2>
                <ul className="space-y-2">
                  {patient.medications.map((med, i) => (
                    <li key={i} className="p-3 bg-slate-50 border border-slate-200 rounded-md flex items-center gap-3">
                      <Pill className="w-5 h-5 text-teal-600" />
                      <span className="font-medium">{med}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {tab === 'notes' && (
            <div className="space-y-6 animate-in fade-in">
              <h2 className="text-xl font-bold font-display border-b pb-2">Past Visit Notes</h2>
              <div className="space-y-4">
                {patient.pastVisits.length > 0 ? (
                  patient.pastVisits.map((visit, i) => (
                    <div key={i} className="p-4 border border-[var(--color-border)] rounded-md hover:bg-slate-50 transition-colors">
                      <div className="font-semibold text-[var(--color-primary)] mb-2">{visit.date}</div>
                      <p className="text-slate-700 leading-relaxed">{visit.notes}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-500">No past visit notes found.</p>
                )}
              </div>
            </div>
          )}

          {tab === 'new_note' && (
            <div className="animate-in fade-in max-w-2xl">
              <h2 className="text-xl font-bold font-display border-b pb-2 mb-6">Add Clinical Note</h2>
              
              {noteSaved && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-800 rounded-md flex items-center gap-3 animate-in slide-in-from-top-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <p className="font-medium">Note saved successfully.</p>
                </div>
              )}

              <form onSubmit={handleSaveNote} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1" htmlFor="noteType">Encounter Type</label>
                  <select id="noteType" className="clinical-input bg-white w-full md:w-64">
                    <option>Standard Consultation</option>
                    <option>Follow-up</option>
                    <option>Prescription Update</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1" htmlFor="noteContent">Clinical Observations & Plan</label>
                  <textarea 
                    id="noteContent" 
                    rows="6" 
                    required
                    className="clinical-input" 
                    placeholder="Enter subjective, objective, assessment, and plan details..."
                  ></textarea>
                </div>
                <div className="pt-4">
                  <button type="submit" className="clinical-button flex items-center gap-2">
                    <Save className="w-4 h-4" /> Save Note
                  </button>
                </div>
              </form>
            </div>
          )}

        </div>
      </div>

      <div className="flex justify-end mt-6 border-t border-[var(--color-border)] pt-6">
        <button className="clinical-button px-8">Update Records</button>
      </div>
    </div>
  );
}
