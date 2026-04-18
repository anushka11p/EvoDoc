import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Layout from './components/Layout';
// Nurse / Receptionist Pages
import PatientIntake from './pages/NurseReceptionist/PatientIntake';
import AppointmentBooking from './pages/NurseReceptionist/AppointmentBooking';
import AppointmentsList from './pages/NurseReceptionist/AppointmentsList';
// Doctor Pages
import DoctorDashboard from './pages/Doctor/DoctorDashboard';
import DoctorAppointments from './pages/Doctor/DoctorAppointments';
import PatientDetails from './pages/Doctor/PatientDetails';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Default redirect to Doctor Dashboard to showcase */}
          <Route index element={<Navigate to="/doctor/dashboard" replace />} />
          
          {/* Nurse & Receptionist Portal Routes */}
          <Route path="intake" element={<PatientIntake />} />
          <Route path="book" element={<AppointmentBooking />} />
          <Route path="appointments" element={<AppointmentsList />} />
          
          {/* Doctor Portal Routes */}
          <Route path="doctor/dashboard" element={<DoctorDashboard />} />
          <Route path="doctor/schedule" element={<DoctorAppointments />} />
          <Route path="doctor/patient/:id" element={<PatientDetails />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
