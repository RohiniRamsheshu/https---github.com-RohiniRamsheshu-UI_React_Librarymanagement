// src/components/BookAvailable.js
import React, { useEffect, useState } from 'react';
import { getAvailableBooks } from '../services/api';

const BookAvailable = () => {
  const [books, setBooks] = useState([]);
  const [message, setMessage] = useState('');

  const fetchAvailableBooks = async () => {
    try {
      const res = await getAvailableBooks();
      setBooks(res.data);
      setMessage('');
    } catch (err) {
      setMessage('❌ Failed to fetch available books');
    }
  };

  useEffect(() => {
    fetchAvailableBooks();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>📚 Book Master — Available Books</h2>
      <button onClick={fetchAvailableBooks}>🔄 Refresh</button>
      {message && <p style={{ color: 'red' }}>{message}</p>}
      <table border="1" style={{ marginTop: '15px', width: '80%', margin: 'auto' }}>
        <thead>
          <tr>
            <th>Book ID</th>
            <th>📘 Title</th>
            <th>✍️ Author</th>
            <th>✅ Available</th>
          </tr>
        </thead>
        <tbody>
          {books.map(book => (
            <tr key={book.bookId}>
              <td>{book.bookId}</td>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.available}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookAvailable;
