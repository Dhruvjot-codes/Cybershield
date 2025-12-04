import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MobileLayout from './components/MobileLayout';
import Welcome from './pages/Welcome';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import FraudAlert from './pages/FraudAlert';
import Awareness from './pages/Awareness';
import Complaint from './pages/Complaint';
import Profile from './pages/Profile';
import Admin from './pages/Admin';

function App() {
  return (
    <Routes>
      <Route element={<MobileLayout />}>
        <Route path="/" element={<Navigate to="/welcome" replace />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/alerts" element={<FraudAlert />} />
        <Route path="/awareness" element={<Awareness />} />
        <Route path="/complaint" element={<Complaint />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<Admin />} />
      </Route>
    </Routes>
  );
}

export default App;
