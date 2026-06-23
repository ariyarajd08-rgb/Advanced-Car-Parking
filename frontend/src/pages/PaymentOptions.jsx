import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import { CreditCard, Wallet, QrCode, ArrowRight, CheckCircle, RefreshCw } from 'lucide-react';

const PaymentOptions = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state;

  const [paymentMethod, setPaymentMethod] = useState('online'); // online vs cash
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!bookingData) {
      navigate('/home');
    }
  }, [bookingData, navigate]);

  const handlePayment = async () => {
    setSubmitting(true);
    setError('');
    try {
      // 1. Create the booking entry (starts as paymentStatus = pending)
      const res = await api.createBooking({
        ...bookingData,
        paymentMethod
      });

      const bookingId = res.booking.bookingId;

      if (paymentMethod === 'online') {
        // 2. Simulate confirming the online payment immediately
        // (In a real system this would wait for webhooks, but for our app we confirm it right after)
        await api.confirmPayment({
          bookingId,
          upiId: 'aps@upi',
          transactionId: `TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
        });
      }

      // Redirect to Confirmation page with booking ID
      navigate('/booking/confirmation', {
        state: {
          bookingId,
          paymentMethod,
          paymentStatus: paymentMethod === 'online' ? 'paid' : 'pending',
          bookingData
        }
      });
    } catch (err) {
      console.error(err);
      setError(err.message || 'Payment processing failed. Please try again.');
      setSubmitting(false);
    }
  };

  if (!bookingData) return null;

  // Generate real Google Chart QR code URL for the UPI link
  const upiId = 'aps@upi';
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=${upiId}%26pn=AdvancedParkingSystem%26am=${bookingData.totalAmount}%26cu=INR`;

  return (
    <div className="container animate-fade-in" style={{ padding: '60px 24px', minHeight: '80vh', display: 'flex', justifyContent: 'center' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '640px', padding: '40px', height: 'fit-content' }}>
        <h2 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px', textAlign: 'center' }}>Payment Options</h2>
        <p style={{ color: 'var(--color-text-dim)', fontSize: '14px', marginBottom: '32px', textAlign: 'center' }}>
          Select your preferred payment channel to complete the reservation of slot {bookingData.slotNumber}
        </p>

        {error && (
          <div style={{ background: 'rgba(255, 23, 68, 0.1)', border: '1px solid var(--color-danger)', color: 'var(--color-danger)', padding: '12px', borderRadius: '8px', marginBottom: '24px', fontSize: '14px' }}>
            {error}
          </div>
        )}

        {/* Tab Selection */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
          <div 
            onClick={() => setPaymentMethod('online')}
            style={{
              border: paymentMethod === 'online' ? '2px solid var(--color-primary)' : '1px solid var(--glass-border)',
              borderRadius: '12px',
              padding: '18px',
              cursor: 'pointer',
              background: paymentMethod === 'online' ? 'rgba(59, 130, 246, 0.05)' : 'transparent',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'all 0.2s'
            }}
          >
            <QrCode size={24} style={{ color: paymentMethod === 'online' ? 'var(--color-primary)' : 'var(--color-muted)' }} />
            <div>
              <div style={{ fontWeight: '700', fontSize: '15px' }}>Online Payment</div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-dim)' }}>UPI Apps & QR Codes</div>
            </div>
          </div>

          <div 
            onClick={() => setPaymentMethod('cash')}
            style={{
              border: paymentMethod === 'cash' ? '2px solid var(--color-accent)' : '1px solid var(--glass-border)',
              borderRadius: '12px',
              padding: '18px',
              cursor: 'pointer',
              background: paymentMethod === 'cash' ? 'rgba(0, 230, 118, 0.05)' : 'transparent',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'all 0.2s'
            }}
          >
            <Wallet size={24} style={{ color: paymentMethod === 'cash' ? 'var(--color-accent)' : 'var(--color-muted)' }} />
            <div>
              <div style={{ fontWeight: '700', fontSize: '15px' }}>Cash Payment</div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-dim)' }}>Pay at Parking Office</div>
            </div>
          </div>
        </div>

        {/* Render Panels */}
        {paymentMethod === 'online' ? (
          <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '32px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <h4 style={{ fontWeight: '700', marginBottom: '16px', fontSize: '15px' }}>Scan QR to Pay: ₹{bookingData.totalAmount}</h4>
            <div style={{
              background: '#fff',
              padding: '12px',
              borderRadius: '12px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
              marginBottom: '20px'
            }}>
              <img src={qrUrl} alt="UPI QR Code" style={{ width: '180px', height: '180px', display: 'block' }} />
            </div>

            <div style={{ fontSize: '13px', color: 'var(--color-text-dim)', marginBottom: '24px', textAlign: 'center' }}>
              UPI ID: <span style={{ color: '#fff', fontWeight: 'bold' }}>{upiId}</span>
            </div>

            <div style={{ borderTop: '1px solid var(--glass-border)', width: '100%', padding: '16px 0 0 0' }}>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', opacity: 0.8, fontSize: '11px', fontWeight: 'bold' }}>
                <span style={{ border: '1px solid var(--glass-border)', padding: '4px 8px', borderRadius: '4px' }}>Google Pay</span>
                <span style={{ border: '1px solid var(--glass-border)', padding: '4px 8px', borderRadius: '4px' }}>PhonePe</span>
                <span style={{ border: '1px solid var(--glass-border)', padding: '4px 8px', borderRadius: '4px' }}>Paytm</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="glass-panel" style={{ padding: '32px', marginBottom: '32px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ fontWeight: '700', fontSize: '15px', color: 'var(--color-accent)' }}>Cash Mode Selected</div>
              <p style={{ color: 'var(--color-text-dim)', fontSize: '13px', lineHeight: '1.6' }}>
                Your reservation will be created with status <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>PENDING</span>.
              </p>
              <ul style={{ fontSize: '12px', color: 'var(--color-text-dim)', paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li>Proceed directly to the parking operations desk on arrival.</li>
                <li>Present your unique booking ID to cashier.</li>
                <li>Complete payment to receive a printed tax receipt.</li>
              </ul>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => navigate(-1)} className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>Back</button>
          <button 
            onClick={handlePayment} 
            disabled={submitting}
            className={paymentMethod === 'online' ? 'btn-primary' : 'btn-accent'} 
            style={{ flex: 2, justifyContent: 'center' }}
          >
            {submitting ? (
              <>
                <RefreshCw className="spinner" size={18} /> Processing...
              </>
            ) : (
              <>
                Confirm & Book Slot ({paymentMethod === 'online' ? 'Simulate Online' : 'Cash'}) <ArrowRight size={18} />
              </>
            )}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spinner {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default PaymentOptions;
