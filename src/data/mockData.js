export const doctors = [
  { id: 'd1', name: 'Dr. Sarah Chen', specialization: 'Cardiology', available: true },
  { id: 'd2', name: 'Dr. Marcus Webb', specialization: 'General Practice', available: false },
  { id: 'd3', name: 'Dr. Emily Rostova', specialization: 'Pediatrics', available: true },
];

export const patients = [
  {
    id: 'p1',
    name: 'James Harrington',
    dob: '1982-05-14',
    age: 43,
    gender: 'Male',
    contact: '(555) 012-3456',
    emergencyContact: 'Sarah Harrington - (555) 012-3499',
    bloodGroup: 'O+',
    allergies: ['Penicillin', 'Peanuts'],
    chronicConditions: ['Hypertension'],
    medications: ['Lisinopril 10mg daily'],
    pastVisits: [
      { date: '2024-01-15', notes: 'Routine checkup. BP slightly elevated.' }
    ]
  },
  {
    id: 'p2',
    name: 'Maria Gonzalez',
    dob: '1990-11-20',
    age: 35,
    gender: 'Female',
    contact: '(555) 987-6543',
    emergencyContact: 'Juan Gonzalez - (555) 987-6500',
    bloodGroup: 'A+',
    allergies: ['None'],
    chronicConditions: ['Asthma'],
    medications: ['Albuterol inhaler as needed'],
    pastVisits: [
      { date: '2023-10-05', notes: 'Refilled asthma prescription. Lungs clear.' }
    ]
  }
];

export const appointments = [
  {
    id: 'a1',
    patientId: 'p1',
    doctorId: 'd2',
    date: new Date().toISOString().split('T')[0],
    time: '09:00 AM',
    type: 'Follow-up',
    status: 'Scheduled',
    notes: 'Check blood pressure progress'
  },
  {
    id: 'a2',
    patientId: 'p2',
    doctorId: 'd1',
    date: new Date().toISOString().split('T')[0],
    time: '11:30 AM',
    type: 'New Consultation',
    status: 'Completed',
    notes: 'Experiencing sudden chest tightness'
  },
  {
    id: 'a3',
    patientId: 'p1',
    doctorId: 'd3',
    date: '2026-04-19',
    time: '02:00 PM',
    type: 'Follow-up',
    status: 'Cancelled',
    notes: 'Patient rescheduled'
  }
];
