import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, CalendarRange, CalendarDays } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="container animate-fade-in" style={{ padding: '60px 24px', minHeight: '80vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontSize: '42px', fontWeight: '800', marginBottom: '16px' }}>Select Parking Scheme</h2>
        <p style={{ color: 'var(--color-text-dim)', fontSize: '16px', maxWidth: '600px', margin: '0 auto' }}>
          Reserve your slot by choosing between our long-term monthly subscription or flexible daily pricing.
        </p>
      </div>

      <div className="grid-2" style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Option 1: Permanent Parking */}
        <div 
          onClick={() => navigate('/booking/permanent')}
          className="glass-panel glass-panel-hover" 
          style={{
            padding: '48px',
            cursor: 'pointer',
            border: '1px solid rgba(59, 130, 246, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            transition: 'all 0.3s ease'
          }}
        >
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '24px',
            background: 'rgba(59, 130, 246, 0.1)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            color: 'var(--color-primary)',
            marginBottom: '24px'
          }}>
            <CalendarRange size={40} />
          </div>
          <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '12px' }}>Option 1: Permanent Parking</h3>
          <p style={{ color: 'var(--color-text-dim)', fontSize: '15px', lineHeight: '1.6', marginBottom: '24px' }}>
            Book for a fixed monthly rate. Highly recommended for residents, corporate office workers, and daily commuters who want a dedicated slot.
          </p>
          <div style={{ marginTop: 'auto', background: 'rgba(255,255,255,0.05)', padding: '8px 20px', borderRadius: '20px', fontWeight: 'bold' }}>
            Rate: <span style={{ color: 'var(--color-primary)' }}>₹1,500</span> / month
          </div>
        </div>

        {/* Option 2: Temporary Parking */}
        <div 
          onClick={() => navigate('/booking/temporary')}
          className="glass-panel glass-panel-hover" 
          style={{
            padding: '48px',
            cursor: 'pointer',
            border: '1px solid rgba(0, 230, 118, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            transition: 'all 0.3s ease'
          }}
        >
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '24px',
            background: 'rgba(0, 230, 118, 0.1)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            color: 'var(--color-accent)',
            marginBottom: '24px'
          }}>
            <CalendarDays size={40} />
          </div>
          <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '12px' }}>Option 2: Temporary Parking</h3>
          <p style={{ color: 'var(--color-text-dim)', fontSize: '15px', lineHeight: '1.6', marginBottom: '24px' }}>
            Book for specific start and end dates. Perfect for short visits, weekend travelers, shopping trips, or business travelers.
          </p>
          <div style={{ marginTop: 'auto', background: 'rgba(255,255,255,0.05)', padding: '8px 20px', borderRadius: '20px', fontWeight: 'bold' }}>
            Rate: <span style={{ color: 'var(--color-accent)' }}>₹100</span> / day
          </div>
        </div>
      </div>

      {/* Rules Banner */}
      <div className="glass-panel" style={{
        marginTop: '60px',
        padding: '24px 32px',
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
        border: '1px solid rgba(245, 158, 11, 0.15)',
        background: 'rgba(245, 158, 11, 0.02)'
      }}>
        <ShieldAlert size={32} style={{ color: 'var(--color-warning)' }} />
        <div>
          <h4 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--color-warning)', marginBottom: '4px' }}>Notice for All Customers</h4>
          <p style={{ color: 'var(--color-text-dim)', fontSize: '14px' }}>
            Slot cancellations are subject to the parking rules. Ensure payments are settled within the grace period (2-3 days) to preserve active slot bookings.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
