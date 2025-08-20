import React, { useEffect, useState } from 'react';
import { getAvailableBooks } from '../services/api';

const BookAvailable = ({ refreshTrigger }) => {
  const [books, setBooks] = useState([]);
  const [message, setMessage] = useState('');

  const fetchAvailableBooks = async () => {
    try {
      const res = await getAvailableBooks();
      setBooks(res.data || []);
      setMessage('');
    } catch (err) {
      console.error(err);
      setMessage('❌ Failed to fetch available books');
      setBooks([]);
    }
  };

  // Fetch on mount and whenever refreshTrigger changes
  useEffect(() => {
    fetchAvailableBooks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshTrigger]);

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ fontSize: '28px', marginBottom: '20px' }}>
        📚 Book Master — Available Books
      </h2>

      <button
        onClick={fetchAvailableBooks}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer',
          borderRadius: '5px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          marginBottom: '15px'
        }}
      >
        🔄 Refresh
      </button>

      {message && <p style={{ color: 'red', fontSize: '16px' }}>{message}</p>}

      <table
        border="1"
        style={{
          marginTop: '25px',
          width: '90%',
          margin: 'auto',
          fontSize: '18px',
          borderCollapse: 'collapse',
          textAlign: 'center'
        }}
      >
        <thead>
          <tr style={{ backgroundColor: '#f4f4f4', fontWeight: 'bold', fontSize: '20px' }}>
            <th>Book ID</th>
            <th>📘 Title</th>
            <th>✍️ Author</th>
            <th>📦 Total</th>
            <th>✅ Available</th>
          </tr>
        </thead>
        <tbody>
          {books.length > 0 ? (
            books.map((book) => (
              <tr key={book.bookId}>
                <td>{book.bookId}</td>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.totalCopies ?? book.TotalCopies ?? book.total ?? '—'}</td>
                <td>{book.available ?? book.Available ?? '—'}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ padding: '14px' }}>
                No available books.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BookAvailable;
