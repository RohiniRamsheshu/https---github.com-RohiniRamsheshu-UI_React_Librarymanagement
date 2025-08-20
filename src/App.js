import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import BookAvailable from './components/BookAvailable';
import MemberMaster from './components/MemberMaster';
import RentBook from './components/RentBook';
import ReturnBook from './components/ReturnBook';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(false);

  const handleRefresh = () => {
    setRefreshTrigger(prev => !prev); // Toggle trigger
  };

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

        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', marginBottom: '30px' }}>
          <Link to="/book"><button style={buttonStyle}>Book Master</button></Link>
          <Link to="/members"><button style={buttonStyle}>Member Master</button></Link>
          <Link to="/rent"><button style={buttonStyle}>Rent a Book</button></Link>
          <Link to="/return"><button style={buttonStyle}>Return a Book</button></Link>
        </div>

        <Routes>
          <Route path="/book" element={<BookAvailable refreshTrigger={refreshTrigger} />} />
          <Route path="/members" element={<MemberMaster refreshTrigger={refreshTrigger} />} />
          <Route path="/rent" element={<RentBook onSuccess={handleRefresh} />} />
          <Route path="/return" element={<ReturnBook onSuccess={handleRefresh} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
