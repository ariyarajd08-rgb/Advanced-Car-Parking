const API_URL = 'https://advanced-car-parking.onrender.com/api';

const request = async (endpoint, options = {}) => {
  const token = localStorage.getItem('aps_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
};

export const api = {
  // Auth
  login: (credentials) => request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  register: (userData) => request('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
  googleLogin: (googleData) => request('/auth/google', { method: 'POST', body: JSON.stringify(googleData) }),

  // Slots
  getSlots: () => request('/slots'),
  updateSlotStatus: (slotNumber, data) => request(`/slots/${slotNumber}/status`, { method: 'PUT', body: JSON.stringify(data) }),

  // Bookings
  createBooking: (bookingData) => request('/bookings', { method: 'POST', body: JSON.stringify(bookingData) }),
  getUserBookings: () => request('/bookings/user'),
  getBookingDetails: (bookingId) => request(`/bookings/${bookingId}`),
  renewBooking: (bookingId, renewalData) => request(`/bookings/${bookingId}/renew`, { method: 'POST', body: JSON.stringify(renewalData) }),

  // Payments
  confirmPayment: (paymentData) => request('/payments/confirm', { method: 'POST', body: JSON.stringify(paymentData) }),
  getUserPayments: () => request('/payments/user'),

  // Admin
  getAdminStats: () => request('/admin/dashboard-stats'),
  getAllBookings: () => request('/admin/bookings'),
  getAllPayments: () => request('/admin/payments'),
  getAllCustomers: () => request('/admin/customers'),
  confirmCashPayment: (bookingId) => request(`/admin/payments/${bookingId}/confirm-cash`, { method: 'POST' }),
  addSlot: (slotNumber) => request('/admin/slots', { method: 'POST', body: JSON.stringify({ slotNumber }) }),
  removeSlot: (slotNumber) => request(`/admin/slots/${slotNumber}`, { method: 'DELETE' }),
  forceUpdateSlotStatus: (slotNumber, status) => request(`/admin/slots/${slotNumber}/status`, { method: 'PUT', body: JSON.stringify({ status }) }),
  triggerReminders: () => request('/admin/trigger-reminders', { method: 'POST' }),
};
