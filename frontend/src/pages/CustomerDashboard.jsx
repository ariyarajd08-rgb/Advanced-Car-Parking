import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { generateInvoicePDF } from '../utils/pdfGenerator';
import { Car, Download, Calendar, RefreshCw, Clock, AlertTriangle, AlertCircle, CheckCircle } from 'lucide-react';

const CustomerDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Renewal modal states
  const [renewBookingId, setRenewBookingId] = useState(null);
  const [renewDuration, setRenewDuration] = useState(1);
  const [renewMethod, setRenewMethod] = useState('online');
  const [renewing, setRenewing] = useState(false);

  const fetchUserBookings = async () => {
    try {
      const data = await api.getUserBookings();
      setBookings(data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserBookings();
  }, []);

  const handleDownloadInvoice = (booking) => {
    generateInvoicePDF(booking, false);
  };

  const handleOpenRenew = (bookingId) => {
    setRenewBookingId(bookingId);
    setRenewDuration(1);
  };

  const handleRenewSubmit = async (e) => {
    e.preventDefault();
    setRenewing(true);
    try {
      await api.renewBooking(renewBookingId, {
        additionalDuration: renewDuration,
        paymentMethod: renewMethod
      });
      alert('Renewal request submitted! Please complete payment.');
      setRenewBookingId(null);
      fetchUserBookings();
    } catch (err) {
      alert(err.message || 'Renewal failed.');
    } finally {
      setRenewing(false);
    }
  };

  // Helper to check if a booking is due for payment
  const getStatusBadge = (status) => {
    switch (status) {
      case 'paid':
        return <span style={{ padding: '4px 8px', borderRadius: '4px', background: 'rgba(0, 230, 118, 0.1)', color: '#00e676', fontSize: '12px', fontWeight: 'bold' }}>PAID</span>;
      case 'pending':
        return <span style={{ padding: '4px 8px', borderRadius: '4px', background: 'rgba(245, 158, 11, 0.1)', color: 'var(--color-warning)', fontSize: '12px', fontWeight: 'bold' }}>PENDING</span>;
      case 'overdue':
        return <span style={{ padding: '4px 8px', borderRadius: '4px', background: 'rgba(255, 23, 68, 0.1)', color: 'var(--color-danger)', fontSize: '12px', fontWeight: 'bold' }} className="blink-glow">OVERDUE</span>;
      default:
        return null;
    }
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px', minHeight: '80vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <div>
          <h2 style={{ fontSize: '32px', fontWeight: '800' }}>Customer Dashboard</h2>
          <p style={{ color: 'var(--color-text-dim)', fontSize: '14px' }}>Manage your active parking reservations and bills</p>
        </div>
        <button onClick={fetchUserBookings} className="btn-secondary" style={{ padding: '10px 18px' }}>
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--color-text-dim)' }}>Loading your dashboard...</div>
      ) : error ? (
        <div style={{ textAlign: 'center', color: 'var(--color-danger)', padding: '40px' }}>{error}</div>
      ) : bookings.length === 0 ? (
        <div className="glass-panel" style={{ padding: '60px', textAlign: 'center' }}>
          <Car size={48} style={{ color: 'var(--color-muted)', marginBottom: '16px' }} />
          <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>No Active Bookings</h3>
          <p style={{ color: 'var(--color-text-dim)', fontSize: '14px', marginBottom: '24px' }}>You do not have any active parking slot reservations yet.</p>
          <a href="/home" className="btn-primary">Book Your First Slot</a>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {bookings.map((booking) => {
            const isPermanent = booking.parkingType === 'permanent';
            const rateStr = isPermanent ? '₹1500/mo' : '₹100/day';
            const durationStr = `${booking.duration} ${isPermanent ? 'Month' : 'Day'}${booking.duration > 1 ? 's' : ''}`;
            const isPendingOnline = booking.paymentStatus === 'pending' && booking.paymentMethod === 'online';

            return (
              <div key={booking._id} className="glass-panel" style={{
                padding: '24px 32px',
                display: 'grid',
                gridTemplateColumns: '80px 1fr 1fr 120px 240px',
                alignItems: 'center',
                gap: '24px',
                border: booking.paymentStatus === 'overdue' ? '1px solid rgba(255, 23, 68, 0.3)' : '1px solid var(--glass-border)'
              }}>
                {/* Slot Display */}
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '16px',
                  background: 'rgba(59, 130, 246, 0.08)',
                  border: '2px dashed var(--color-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '800',
                  fontSize: '20px',
                  color: 'var(--color-primary)'
                }}>
                  {booking.slotNumber}
                </div>

                {/* Info Block */}
                <div>
                  <h4 style={{ fontWeight: '700', fontSize: '16px' }}>{booking.bookingId}</h4>
                  <p style={{ color: 'var(--color-text-dim)', fontSize: '13px', textTransform: 'capitalize' }}>
                    {booking.parkingType} Parking ({rateStr})
                  </p>
                  <span style={{ fontSize: '11px', color: 'var(--color-muted)' }}>
                    Vehicle: {booking.carCompany} {booking.carModel} ({booking.vehicleNumber})
                  </span>
                </div>

                {/* Dates */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--color-text-dim)' }}>
                    <Calendar size={14} /> <span>Due: {new Date(booking.endDate).toLocaleDateString()}</span>
                  </div>
                  <span style={{ fontSize: '12px', color: 'var(--color-muted)' }}>Duration: {durationStr}</span>
                </div>

                {/* Status */}
                <div>
                  {getStatusBadge(booking.paymentStatus)}
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                  <button onClick={() => handleDownloadInvoice(booking)} className="btn-secondary" style={{ padding: '8px 12px', fontSize: '13px' }}>
                    <Download size={14} /> E-Bill
                  </button>
                  <button onClick={() => handleOpenRenew(booking.bookingId)} className="btn-primary" style={{ padding: '8px 16px', fontSize: '13px' }}>
                    <RefreshCw size={14} /> Renew
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Renewal Dialog Modal */}
      {renewBookingId && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(4,7,19,0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div className="glass-panel animate-fade-in" style={{ width: '90%', maxWidth: '450px', padding: '32px' }}>
            <h3 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '16px' }}>Renew Parking Slot</h3>
            
            <form onSubmit={handleRenewSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', color: 'var(--color-text-dim)' }}>Extend Duration</label>
                <select
                  value={renewDuration}
                  onChange={(e) => setRenewDuration(Number(e.target.value))}
                  style={{ padding: '10px', background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)', color: '#fff', borderRadius: '6px' }}
                >
                  {[1, 2, 3, 6, 12].map(d => (
                    <option key={d} value={d}>{d} {bookings.find(b => b.bookingId === renewBookingId)?.parkingType === 'permanent' ? 'Month' : 'Day'}{d > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', color: 'var(--color-text-dim)' }}>Payment Mode</label>
                <select
                  value={renewMethod}
                  onChange={(e) => setRenewMethod(e.target.value)}
                  style={{ padding: '10px', background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)', color: '#fff', borderRadius: '6px' }}
                >
                  <option value="online">Online Payment (UPI)</option>
                  <option value="cash">Cash Payment (Office)</option>
                </select>
              </div>

              <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
                <button type="button" onClick={() => setRenewBookingId(null)} className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
                <button type="submit" disabled={renewing} className="btn-primary" style={{ flex: 2, justifyContent: 'center' }}>
                  Confirm Renewal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .blink-glow {
          box-shadow: 0 0 10px rgba(255, 23, 68, 0.4);
          animation: blink 2s infinite;
        }
        @keyframes blink {
          0% { opacity: 1; }
          50% { opacity: 0.7; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default CustomerDashboard;
