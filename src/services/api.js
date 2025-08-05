import axios from 'axios';

const API_BASE_URL = 'https://localhost:7087/api';  

const api = axios.create({ baseURL: API_BASE_URL});

export const getAvailableBooks = () => axios.get(`${API_BASE_URL}/book/available`);

export const rentBook = (bookId, memberId) => api.post('/rental/rent', { bookId, memberId });

export const getAllMembers = () => api.get('/member/all'); // (assuming you have this endpoint, or mock member list)

export const returnBook = (bookId, memberId) => api.post('/rental/return', { bookId, memberId });

export const getRentalHistory = (memberId) => api.get(`/rental/history?memberId=${memberId}`);




