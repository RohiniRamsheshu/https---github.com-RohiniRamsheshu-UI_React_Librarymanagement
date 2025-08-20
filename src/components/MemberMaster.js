import React, { useState, useEffect } from 'react';
import { getRentalHistory } from '../services/api';
import { useSearchParams } from 'react-router-dom';

const MemberMaster = ({ refreshTrigger }) => {
  const [searchParams] = useSearchParams();
  const initialMemberId = searchParams.get('memberId') || '';
  const [memberId, setMemberId] = useState(initialMemberId);
  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState('');

  const fetchHistory = async (id) => {
    if (!id) {
      setHistory([]);
      return;
    }
    try {
      const res = await getRentalHistory(parseInt(id));
      setHistory(res.data || []);
      setMessage(res.data && res.data.length ? '' : 'No rental history found for this member.');
    } catch (err) {
      console.error(err);
      setMessage('❌ Failed to fetch rental history');
      setHistory([]);
    }
  };

  // Fetch when user clicks Get History
  const handleFetchHistory = () => {
    if (!memberId) {
      setMessage('Please enter a Member ID');
      setHistory([]);
      return;
    }
    fetchHistory(memberId);
  };

  // Re-fetch when refreshTrigger changes (only if memberId exists)
  useEffect(() => {
    if (memberId) fetchHistory(memberId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshTrigger]);

  // Fetch if url contains ?memberId=... on initial mount
  useEffect(() => {
    if (initialMemberId) {
      setMemberId(initialMemberId);
      fetchHistory(initialMemberId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Styles
  const inputStyle = { padding: '10px', fontSize: '16px', width: '300px' };
  const cardStyle = {
    background: '#fff',
    padding: '14px',
    marginBottom: '12px',
    borderRadius: '8px',
    border: '1px solid #e0e0e0',
    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
    textAlign: 'left',
    maxWidth: '720px',
    marginLeft: 'auto',
    marginRight: 'auto'
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '18px' }}>👤 Member Rental History</h2>

      <div style={{ textAlign: 'center', marginBottom: '12px' }}>
        <label style={{ marginRight: '8px' }}>Enter Member ID:</label>
        <input
          type="number"
          value={memberId}
          onChange={(e) => setMemberId(e.target.value)}
          placeholder="Enter Member ID"
          style={inputStyle}
        />
        <div style={{ marginTop: '10px' }}>
          <button onClick={handleFetchHistory} style={{ padding: '8px 16px', cursor: 'pointer' }}>
            Get History
          </button>
        </div>
      </div>

      {message && <p style={{ color: 'red', textAlign: 'center', marginTop: '12px' }}>{message}</p>}

      {history.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          {history.map((rental, idx) => {
            const rentDate = rental.rentDate ? new Date(rental.rentDate).toLocaleDateString() : 'N/A';
            const returnDate = rental.returnDate ? new Date(rental.returnDate).toLocaleDateString() : null;
            const returned = !!rental.isReturned;

            return (
              <div key={idx} style={cardStyle}>
                <h3 style={{ margin: 0, fontSize: '16px', color: '#222' }}>
                  📚 <span style={{ color: '#0b5ed7' }}>Book ID:</span>{' '}
                  <span style={{ marginLeft: '6px', color: '#111' }}>{rental.bookId}</span>
                </h3>

                <p style={{ margin: '6px 0', fontSize: '14px', color: '#444' }}>
                  <strong>📅 Rented:</strong> <span style={{ marginLeft: '6px' }}>{rentDate}</span>
                </p>

                <p style={{ margin: '6px 0', fontSize: '14px', color: '#444' }}>
                  <strong>🔁 Returned:</strong>{' '}
                  {returned ? (
                    <span style={{ color: 'green', fontWeight: 600, marginLeft: '6px' }}>✅ Yes</span>
                  ) : (
                    <span style={{ color: 'red', fontWeight: 600, marginLeft: '6px' }}>❌ No</span>
                  )}
                </p>

                {returnDate && (
                  <p style={{ margin: '6px 0', fontSize: '14px', color: '#444' }}>
                    <strong>📦 Return Date:</strong>{' '}
                    <span style={{ marginLeft: '6px' }}>{returnDate}</span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MemberMaster;
