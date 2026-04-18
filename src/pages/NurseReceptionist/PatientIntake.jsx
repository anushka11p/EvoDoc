import React, { useState } from 'react';
import { Save, CheckCircle2 } from 'lucide-react';
import { patients } from '../../data/mockData';

export default function PatientIntake() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    // Calculate approximate age
    const dob = formData.get('dob');
    const age = new Date().getFullYear() - new Date(dob).getFullYear();

    const newPatient = {
      id: `p${Date.now()}`, // unique ID
      name: formData.get('fullName'),
      dob: dob,
      age: age,
      gender: formData.get('gender'),
      contact: formData.get('contact'),
      emergencyContact: formData.get('emergency'),
      bloodGroup: formData.get('bloodGroup') || 'Unknown',
      allergies: formData.get('allergies') ? formData.get('allergies').toString().split(',') : ['None'],
      chronicConditions: formData.get('chronic') ? formData.get('chronic').toString().split(',') : [],
      medications: formData.get('medications') ? formData.get('medications').toString().split(',') : [],
      pastVisits: []
    };

    // Mutate the mock array in-memory so it shows up in other views!
    patients.push(newPatient);

    e.target.reset(); // clear form
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Patient Intake</h1>
        <p className="text-[var(--color-text-muted)]">Register a new patient into the EvoDoc system. Please ensure all details are accurate.</p>
      </div>

      {submitted && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-800 rounded-md flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-green-600" />
          <p className="font-medium">Patient record saved successfully.</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Personal Details */}
        <section className="bg-white p-6 rounded-lg shadow-sm border border-[var(--color-border)]">
          <h2 className="text-lg font-semibold mb-4 border-b border-slate-100 pb-2">Personal Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="fullName">Full Name *</label>
              <input required type="text" id="fullName" name="fullName" className="clinical-input" placeholder="John Doe" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1" htmlFor="dob">Date of Birth *</label>
                <input required type="date" id="dob" name="dob" className="clinical-input" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" htmlFor="gender">Gender *</label>
                <select required id="gender" name="gender" className="clinical-input bg-white">
                  <option value="">Select...</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="contact">Contact Number *</label>
              <input required type="tel" id="contact" name="contact" className="clinical-input" placeholder="(555) 000-0000" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="emergency">Emergency Contact *</label>
              <input required type="text" id="emergency" name="emergency" className="clinical-input" placeholder="Name & Number" />
            </div>
          </div>
        </section>

        {/* Medical Information */}
        <section className="bg-white p-6 rounded-lg shadow-sm border border-[var(--color-border)]">
          <h2 className="text-lg font-semibold mb-4 border-b border-slate-100 pb-2">Medical Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="bloodGroup">Blood Group</label>
              <select id="bloodGroup" name="bloodGroup" className="clinical-input bg-white">
                <option value="">Unknown</option>
                <option>A+</option><option>A-</option>
                <option>B+</option><option>B-</option>
                <option>AB+</option><option>AB-</option>
                <option>O+</option><option>O-</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="allergies">Known Allergies</label>
              <input type="text" id="allergies" name="allergies" className="clinical-input" placeholder="e.g., Penicillin, Peanuts (or None)" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1" htmlFor="chronic">Chronic Conditions</label>
              <textarea id="chronic" name="chronic" rows="2" className="clinical-input" placeholder="Asthma, Hypertension, etc."></textarea>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1" htmlFor="medications">Current Medications</label>
              <textarea id="medications" name="medications" rows="2" className="clinical-input" placeholder="List any ongoing medications..."></textarea>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="flex items-center justify-end gap-4 border-t border-[var(--color-border)] pt-6">
          <button type="reset" className="clinical-button-secondary">Cancel</button>
          <button type="submit" className="clinical-button flex items-center gap-2">
            <Save className="w-4 h-4" />
            Save Patient Record
          </button>
        </div>
      </form>
    </div>
  );
}
