import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, Download, Printer, Home, Calendar } from 'lucide-react';
import { generateInvoicePDF } from '../utils/pdfGenerator';

const BookingConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const confirmationDetails = location.state;

  useEffect(() => {
    if (!confirmationDetails) {
      navigate('/home');
    }
  }, [confirmationDetails, navigate]);

  if (!confirmationDetails) return null;

  const { bookingId, paymentMethod, paymentStatus, bookingData } = confirmationDetails;

  // Re-build a full booking payload for the PDF generator
  const bookingPayload = {
    bookingId,
    paymentMethod,
    paymentStatus,
    ...bookingData,
    createdAt: new Date().toISOString()
  };

  const handleDownload = () => {
    generateInvoicePDF(bookingPayload, false);
  };

  const handlePrint = () => {
    generateInvoicePDF(bookingPayload, true);
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '60px 24px', minHeight: '80vh', display: 'flex', justifyContent: 'center' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '580px', padding: '40px', height: 'fit-content', textAlign: 'center' }}>
        {/* Animated Check icon */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          <div className="success-badge" style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'rgba(0, 230, 118, 0.1)',
            border: '3px solid var(--color-accent)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            color: 'var(--color-accent)'
          }}>
            <CheckCircle size={44} />
          </div>
        </div>

        <h2 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '8px' }}>Booking Confirmed!</h2>
        <p style={{ color: 'var(--color-text-dim)', fontSize: '14px', marginBottom: '32px' }}>
          Your parking space is reserved successfully.
        </p>

        {/* Info card */}
        <div style={{
          background: 'rgba(255,255,255,0.01)',
          border: '1px solid var(--glass-border)',
          borderRadius: '12px',
          padding: '24px',
          textAlign: 'left',
          marginBottom: '36px'
        }}>
          <div style={{ marginBottom: '16px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '12px' }}>
            <span style={{ fontSize: '12px', color: 'var(--color-text-dim)' }}>BOOKING ID</span>
            <div style={{ fontSize: '20px', fontWeight: '800', color: 'var(--color-primary)', letterSpacing: '0.5px' }}>{bookingId}</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px 24px' }}>
            <div>
              <span style={{ fontSize: '11px', color: 'var(--color-text-dim)' }}>ASSIGNED SLOT</span>
              <div style={{ fontWeight: '700', color: 'var(--color-accent)' }}>{bookingData.slotNumber}</div>
            </div>
            <div>
              <span style={{ fontSize: '11px', color: 'var(--color-text-dim)' }}>PARKING TYPE</span>
              <div style={{ fontWeight: '600', textTransform: 'capitalize' }}>{bookingData.parkingType}</div>
            </div>
            <div>
              <span style={{ fontSize: '11px', color: 'var(--color-text-dim)' }}>PAYMENT STATUS</span>
              <div style={{ fontWeight: '700', color: paymentStatus === 'paid' ? '#00e676' : 'var(--color-warning)' }}>
                {paymentStatus.toUpperCase()}
              </div>
            </div>
            <div>
              <span style={{ fontSize: '11px', color: 'var(--color-text-dim)' }}>VEHICLE NUMBER</span>
              <div style={{ fontWeight: '600', textTransform: 'uppercase' }}>{bookingData.vehicleNumber}</div>
            </div>
          </div>
        </div>

        {/* Buttons for Invoice */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
          <button onClick={handleDownload} className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
            <Download size={16} /> Download E-Bill
          </button>
          <button onClick={handlePrint} className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
            <Printer size={16} /> Print E-Bill
          </button>
        </div>

        <button onClick={() => navigate('/home')} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
          <Home size={16} /> Return to Home Page
        </button>
      </div>

      <style>{`
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(0, 230, 118, 0.4); }
          70% { box-shadow: 0 0 0 15px rgba(0, 230, 118, 0); }
          100% { box-shadow: 0 0 0 0 rgba(0, 230, 118, 0); }
        }
        .success-badge {
          animation: pulse 2s infinite;
        }
      `}</style>
    </div>
  );
};

export default BookingConfirmation;
