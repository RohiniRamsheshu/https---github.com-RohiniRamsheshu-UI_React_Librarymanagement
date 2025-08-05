import React, { useState } from 'react';
import { rentBook } from '../services/api';
import { useNavigate } from 'react-router-dom';

const RentBook = () => {
  const [bookId, setBookId] = useState('');
  const [memberId, setMemberId] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleRent = async () => {
    if (!bookId || !memberId) {
      setMessage('Please enter both Book ID and Member ID');
      return;
    }

    try {
      const res = await rentBook(parseInt(bookId), parseInt(memberId));
      const msg = res.data || '✅ Book rented successfully.';
      setMessage(msg);

      // Redirect to Member Master to reflect changes
      setTimeout(() => {
        navigate('/members');
      }, 1500);
    } catch (err) {
      setMessage('❌ Rent failed: ' + (err.response?.data?.error || 'Error occurred'));
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>📖 Rent a Book</h2>

      <label>📘 Enter Book ID:</label>
      <input
        type="number"
        value={bookId}
        onChange={(e) => setBookId(e.target.value)}
        placeholder="Enter Book ID"
        style={{ padding: '10px', fontSize: '16px', width: '300px' }}
      />

      <br /><br />

      <label>👤 Enter Member ID:</label>
      <input
        type="number"
        value={memberId}
        onChange={(e) => setMemberId(e.target.value)}
        placeholder="Enter Member ID"
        style={{ padding: '10px', fontSize: '16px', width: '300px' }} 
      />

      <br /><br />
      <button onClick={handleRent}>Rent Book</button>

      {message && (
        <p style={{ marginTop: '20px', color: message.includes('✅') ? 'green' : 'red' }}>
          {message}
        </p>
      )}
    </div>
  );
};

export default RentBook;
