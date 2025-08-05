import React, { useState } from 'react';
import { getRentalHistory } from '../services/api';

const MemberMaster = () => {
  const [memberId, setMemberId] = useState('');
  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState('');

  const handleFetchHistory = async () => {
    if (!memberId) {
      setMessage('Please enter a Member ID');
      return;
    }

    try {
      const res = await getRentalHistory(parseInt(memberId));
      if (res.data && res.data.length > 0) {
        setHistory(res.data);
        setMessage('');
      } else {
        setMessage('No rental history found for this member.');
        setHistory([]);
      }
    } catch (err) {
      console.error(err);
      setMessage('❌ Failed to fetch rental history');
      setHistory([]);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>👤 Member Rental History</h2>

      <label>Enter Member ID:</label>
      <input
        type="number"
        value={memberId}
        onChange={(e) => setMemberId(e.target.value)}
        placeholder="Enter Member ID"
        style={{ padding: '10px', fontSize: '16px', width: '300px' }}  // 🔥 Added styling

      />
      <br /><br />
      <button onClick={handleFetchHistory}>Get History</button>

      {message && (
        <p style={{ marginTop: '20px', color: 'red' }}>{message}</p>
      )}

      {history.length > 0 && (
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          {history.map((rental, index) => (
            <div key={index} style={{ marginBottom: '10px' }}>
              📚 <strong>Book ID: {rental.bookId}</strong><br />
              📅 Rented: {new Date(rental.rentDate).toLocaleDateString()} |
              🔁 Returned: {rental.isReturned ? "✅ Yes" : "❌ No"}
              {rental.returnDate && (
                <> | 📦 Return Date: {new Date(rental.returnDate).toLocaleDateString()}</>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MemberMaster;
