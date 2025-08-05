import React, { useState } from 'react';
import { returnBook } from '../services/api';

const ReturnBook = () => {
  const [bookId, setBookId] = useState('');
  const [memberId, setMemberId] = useState('');
  const [message, setMessage] = useState('');

  const handleReturn = async () => {
    if (!bookId || !memberId) {
      setMessage('❌ Please enter both Book ID and Member ID');
      return;
    }

    try {
      const res = await returnBook(parseInt(bookId), parseInt(memberId));
      setMessage(res.data.message || '✅ Book returned successfully.');
    } catch (err) {
      const errorMsg = err?.response?.data?.error || err?.message || 'Error occurred';
      setMessage(`❌ Return failed: ${errorMsg}`);
    }
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>🔁 Return a Book</h2>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>📖 Enter Book ID:</label>
        <input
          type="number"
          value={bookId}
          onChange={(e) => setBookId(e.target.value)}
          placeholder="Enter Book ID"
          style={{ padding: '10px', fontSize: '16px', width: '300px' }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>👤 Enter Member ID:</label>
        <input
          type="number"
          value={memberId}
          onChange={(e) => setMemberId(e.target.value)}
          placeholder="Enter Member ID"
          style={{ padding: '10px', fontSize: '16px', width: '300px' }}
        />
      </div>

      <button
        onClick={handleReturn}
        style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
      >
        Return Book
      </button>

      {message && (
        <p style={{
          marginTop: '20px',
          fontSize: '16px',
          color: typeof message === 'string' && message.includes('✅') ? 'green' : 'red'
        }}>
          {typeof message === 'string' ? message : JSON.stringify(message)}
        </p>
      )}
    </div>
  );
};

export default ReturnBook;
