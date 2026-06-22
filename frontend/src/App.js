import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Mock Pages
const Login = () => (
  <div style={{ padding: '40px', textAlign: 'center' }}>
    <h1>🔐 POFM Portal Login</h1>
    <p style={{ marginTop: '20px', color: '#666' }}>
      Welcome to POFM Portal - Customs Declaration Management System
    </p>
    <div style={{ marginTop: '40px', backgroundColor: '#f0f0f0', padding: '20px', borderRadius: '8px' }}>
      <h3>Demo Credentials:</h3>
      <p><strong>Admin:</strong> admin@pofm.local / Admin@123456</p>
      <p><strong>Broker:</strong> broker@tatasteel.com / Broker@123456</p>
      <p><strong>User:</strong> user@tatasteel.com / User@123456</p>
    </div>
    <p style={{ marginTop: '30px', fontSize: '14px', color: '#999' }}>
      Portal Status: ✅ Connected to Backend API
    </p>
  </div>
);

const AdminDashboard = () => (
  <div style={{ padding: '40px' }}>
    <h1>📊 Admin Dashboard</h1>
    <div style={{ marginTop: '30px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
      <div style={{ backgroundColor: '#e3f2fd', padding: '20px', borderRadius: '8px' }}>
        <h3>Companies</h3>
        <p style={{ fontSize: '24px', color: '#1976d2' }}>Loading...</p>
      </div>
      <div style={{ backgroundColor: '#f3e5f5', padding: '20px', borderRadius: '8px' }}>
        <h3>Users</h3>
        <p style={{ fontSize: '24px', color: '#7b1fa2' }}>Loading...</p>
      </div>
      <div style={{ backgroundColor: '#e8f5e9', padding: '20px', borderRadius: '8px' }}>
        <h3>Declarations</h3>
        <p style={{ fontSize: '24px', color: '#388e3c' }}>Loading...</p>
      </div>
      <div style={{ backgroundColor: '#fff3e0', padding: '20px', borderRadius: '8px' }}>
        <h3>Reports</h3>
        <p style={{ fontSize: '24px', color: '#f57c00' }}>Loading...</p>
      </div>
    </div>
  </div>
);

const BrokerDashboard = () => (
  <div style={{ padding: '40px' }}>
    <h1>🏢 Broker Dashboard</h1>
    <p>Company: TATA Steel</p>
    <div style={{ marginTop: '30px', backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
      <h3>Portal Users</h3>
      <p style={{ color: '#666', marginTop: '10px' }}>Managing portal users for your company</p>
    </div>
  </div>
);

const PortalDashboard = () => (
  <div style={{ padding: '40px' }}>
    <h1>📋 Portal User Dashboard</h1>
    <p>User: tatasteel_user</p>
    <div style={{ marginTop: '30px', backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
      <h3>Your Declarations</h3>
      <p style={{ color: '#666', marginTop: '10px' }}>Create and manage customs declarations</p>
    </div>
  </div>
);

const NotFound = () => (
  <div style={{ padding: '40px', textAlign: 'center' }}>
    <h1>404 - Page Not Found</h1>
    <p style={{ marginTop: '20px' }}>
      <a href="/" style={{ color: '#1976d2', textDecoration: 'none' }}>← Back to Login</a>
    </p>
  </div>
);

function App() {
  const [apiStatus, setApiStatus] = useState('checking...');

  useEffect(() => {
    // Check API status
    axios.get(`${API_URL}/health`)
      .then(() => setApiStatus('✅ Connected'))
      .catch(() => setApiStatus('❌ Disconnected'));
  }, []);

  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
        {/* Header */}
        <header style={{ backgroundColor: '#1976d2', color: 'white', padding: '15px 40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0 }}>🚀 POFM Portal</h2>
            <span style={{ fontSize: '14px' }}>API Status: {apiStatus}</span>
          </div>
        </header>

        {/* Content */}
        <main>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/broker" element={<BrokerDashboard />} />
            <Route path="/portal" element={<PortalDashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer style={{ backgroundColor: '#f9f9f9', padding: '20px 40px', textAlign: 'center', color: '#999', marginTop: '40px' }}>
          <p>POFM Portal v1.0.0 | Port Operations & Freight Management System</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
