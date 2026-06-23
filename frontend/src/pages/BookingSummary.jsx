import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ClipboardList, CheckSquare, Square, CreditCard, ShieldAlert } from 'lucide-react';

const BookingSummary = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state;

  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    if (!bookingData) {
      navigate('/home');
    }
  }, [bookingData, navigate]);

  const handleConfirm = () => {
    if (!accepted) return;
    
    // Redirect to Payment Options page passing full state
    navigate('/booking/payment', {
      state: bookingData
    });
  };

  if (!bookingData) return null;

  return (
    <div className="container animate-fade-in" style={{ padding: '60px 24px', minHeight: '80vh', display: 'flex', justifyContent: 'center' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '640px', padding: '40px', height: 'fit-content' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
          <ClipboardList size={32} style={{ color: 'var(--color-primary)' }} />
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: '800' }}>Booking Summary</h2>
            <p style={{ color: 'var(--color-text-dim)', fontSize: '14px' }}>Review your booking details and accept terms</p>
          </div>
        </div>

        {/* Details Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '20px 32px',
          background: 'rgba(255,255,255,0.01)',
          border: '1px solid var(--glass-border)',
          borderRadius: '12px',
          padding: '24px',
          marginBottom: '32px'
        }}>
          <div>
            <span style={{ fontSize: '12px', color: 'var(--color-text-dim)' }}>CUSTOMER NAME</span>
            <div style={{ fontWeight: '600', color: '#fff', fontSize: '15px' }}>{bookingData.customerName}</div>
          </div>
          <div>
            <span style={{ fontSize: '12px', color: 'var(--color-text-dim)' }}>PARKING TYPE</span>
            <div style={{ fontWeight: '600', color: 'var(--color-primary)', fontSize: '15px', textTransform: 'capitalize' }}>
              {bookingData.parkingType} Parking
            </div>
          </div>
          <div>
            <span style={{ fontSize: '12px', color: 'var(--color-text-dim)' }}>SLOT NUMBER</span>
            <div style={{ fontWeight: '800', color: 'var(--color-accent)', fontSize: '18px' }}>{bookingData.slotNumber}</div>
          </div>
          <div>
            <span style={{ fontSize: '12px', color: 'var(--color-text-dim)' }}>DURATION</span>
            <div style={{ fontWeight: '600', color: '#fff', fontSize: '15px' }}>
              {bookingData.duration} {bookingData.parkingType === 'permanent' ? 'Month' : 'Day'}{bookingData.duration > 1 ? 's' : ''}
            </div>
          </div>
          <div>
            <span style={{ fontSize: '12px', color: 'var(--color-text-dim)' }}>START DATE</span>
            <div style={{ fontWeight: '600', color: '#fff', fontSize: '14px' }}>{new Date(bookingData.startDate).toLocaleDateString()}</div>
          </div>
          <div>
            <span style={{ fontSize: '12px', color: 'var(--color-text-dim)' }}>END DATE</span>
            <div style={{ fontWeight: '600', color: '#fff', fontSize: '14px' }}>{new Date(bookingData.endDate).toLocaleDateString()}</div>
          </div>
          <div>
            <span style={{ fontSize: '12px', color: 'var(--color-text-dim)' }}>VEHICLE NUMBER</span>
            <div style={{ fontWeight: '600', color: '#fff', fontSize: '14px', textTransform: 'uppercase' }}>{bookingData.vehicleNumber}</div>
          </div>
          <div>
            <span style={{ fontSize: '12px', color: 'var(--color-text-dim)' }}>TOTAL AMOUNT</span>
            <div style={{ fontWeight: '800', color: '#fff', fontSize: '20px' }}>₹{bookingData.totalAmount}</div>
          </div>
        </div>

        {/* Important Notes / Terms */}
        <div style={{
          background: 'rgba(255, 23, 68, 0.02)',
          border: '1px solid rgba(255, 23, 68, 0.1)',
          borderRadius: '8px',
          padding: '24px',
          marginBottom: '32px'
        }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '15px', fontWeight: '700', color: 'var(--color-danger)', marginBottom: '16px' }}>
            <ShieldAlert size={18} /> Important Notes
          </h4>
          <ol style={{
            fontSize: '13px',
            color: 'var(--color-text-dim)',
            paddingLeft: '18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            lineHeight: '1.5'
          }}>
            <li>Monthly rent must be paid every month.</li>
            <li>Customers get a grace period of 2 to 3 days after due date.</li>
            <li>Reminder notifications will be sent before due date.</li>
            <li>Online payment customers receive reminder with QR code.</li>
            <li>Cash payment customers receive reminder without QR code.</li>
            <li>Failure to pay may result in slot cancellation.</li>
            <li>Customers must follow parking rules.</li>
          </ol>
        </div>

        {/* Checkbox */}
        <div 
          onClick={() => setAccepted(!accepted)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            cursor: 'pointer',
            userSelect: 'none',
            marginBottom: '36px',
            fontSize: '14px',
            color: accepted ? '#fff' : 'var(--color-text-dim)'
          }}
        >
          {accepted ? (
            <CheckSquare size={20} style={{ color: 'var(--color-primary)' }} />
          ) : (
            <Square size={20} style={{ color: 'var(--color-muted)' }} />
          )}
          <span>I accept all Important Notes and Terms & Conditions.</span>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => navigate(-1)} className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>Back</button>
          <button 
            onClick={handleConfirm} 
            disabled={!accepted}
            className="btn-primary" 
            style={{ flex: 2, justifyContent: 'center' }}
          >
            <CreditCard size={18} /> Confirm Booking & Pay
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;
