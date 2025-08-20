import React, { useState } from 'react';
import { rentBook } from '../services/api';

const RentBook = ({ onSuccess }) => {
  const [bookId, setBookId] = useState('');
  const [memberId, setMemberId] = useState('');
  const [message, setMessage] = useState('');

  const handleRent = async () => {
    if (!bookId || !memberId) {
      setMessage('❌ Please enter both Book ID and Member ID');
      return;
    }

    try {
      const res = await rentBook(parseInt(bookId), parseInt(memberId));
      // SP may return string or object; normalize message
      const msg = (res?.data?.message) ?? (typeof res?.data === 'string' ? res.data : JSON.stringify(res?.data));
      setMessage(msg || '✅ Book rented successfully.');

      // trigger app-level refresh
      if (typeof onSuccess === 'function') onSuccess();
    } catch (err) {
      console.error(err);
      const errMsg = err?.response?.data?.error || err?.response?.data || err.message || 'Error occurred';
      setMessage('❌ Rent failed: ' + errMsg);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>📥 Rent a Book</h2>

      <input
        type="number"
        placeholder="Enter Book ID"
        value={bookId}
        onChange={(e) => setBookId(e.target.value)}
        style={{ padding: '10px', fontSize: '16px', width: '250px' }}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Enter Member ID"
        value={memberId}
        onChange={(e) => setMemberId(e.target.value)}
        style={{ padding: '10px', fontSize: '16px', width: '250px' }}
      />
      <br /><br />

      <button onClick={handleRent} style={{ padding: '10px 18px', cursor: 'pointer' }}>
        Rent Book
      </button>

      {message && (
        <p style={{ marginTop: '20px', color: typeof message === 'string' && message.includes('✅') ? 'green' : 'red' }}>
          {typeof message === 'string' ? message : JSON.stringify(message)}
        </p>
      )}
    </div>
  );
};

export default RentBook;
