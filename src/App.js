// App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import BookAvailable from './components/BookAvailable';
import MemberMaster from './components/MemberMaster';
import RentBook from './components/RentBook';
import ReturnBook from './components/ReturnBook';

function App() {
  // 🔁 Shared refresh triggers
  const [bookRefreshTrigger, setBookRefreshTrigger] = useState(0);
  const [memberRefreshTrigger, setMemberRefreshTrigger] = useState(0);

  const refreshBooks = () => setBookRefreshTrigger(prev => prev + 1);
  const refreshMembers = () => setMemberRefreshTrigger(prev => prev + 1);

  // 🎨 Button style
  const buttonStyle = {
    padding: '14px 28px',
    fontSize: '18px',
    fontWeight: 'bold',
    borderRadius: '8px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    minWidth: '150px'
  };

  // 📱 App layout
  const appStyle = {
    backgroundColor: '#f4f4f4',
    minHeight: '100vh',
    padding: '40px',
    fontFamily: 'Segoe UI, sans-serif',
    textAlign: 'center'
  };

  return (
    <Router>
      <div style={appStyle}>
        <h2 style={{ fontSize: '32px', marginBottom: '30px' }}>📚 Library Management</h2>

        {/* 🚀 Top Navigation */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', marginBottom: '30px' }}>
          <Link to="/book"><button style={buttonStyle}>Book Master</button></Link>
          <Link to="/members"><button style={buttonStyle}>Member Master</button></Link>
          <Link to="/rent"><button style={buttonStyle}>Rent a Book</button></Link>
          <Link to="/return"><button style={buttonStyle}>Return a Book</button></Link>
        </div>

        {/* 🔁 Route Components with Refresh Hooks */}
        <Routes>
          <Route path="/book" element={<BookAvailable refreshTrigger={bookRefreshTrigger} />} />
          <Route path="/members" element={<MemberMaster refreshTrigger={memberRefreshTrigger} />} />
          <Route path="/rent" element={<RentBook onSuccess={() => { refreshBooks(); refreshMembers(); }} />} />
          <Route path="/return" element={<ReturnBook onSuccess={() => { refreshBooks(); refreshMembers(); }} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
