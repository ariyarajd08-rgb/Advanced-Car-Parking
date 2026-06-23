import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, ArrowRight, AlertCircle } from 'lucide-react';

const TemporaryParking = () => {
  const navigate = useNavigate();

  // Helper to format Date to YYYY-MM-DD
  const formatDate = (date) => {
    return date.toISOString().split('T')[0];
  };

  const todayStr = formatDate(new Date());
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = formatDate(tomorrow);

  const [startDate, setStartDate] = useState(todayStr);
  const [endDate, setEndDate] = useState(tomorrowStr);
  const [days, setDays] = useState(1);
  const [error, setError] = useState('');

  const pricePerDay = 100;
  const totalAmount = days * pricePerDay;

  useEffect(() => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (end < start) {
      setError('End Date cannot be before Start Date');
      setDays(0);
      return;
    }

    setError('');
    const timeDiff = end.getTime() - start.getTime();
    const diffDays = Math.ceil(timeDiff / (1000 * 3600 * 24));
    
    // Treat same day booking as 1 day minimum
    setDays(diffDays === 0 ? 1 : diffDays);
  }, [startDate, endDate]);

  const handleNext = () => {
    if (error || days <= 0) return;
    
    navigate('/booking/blueprint', {
      state: {
        parkingType: 'temporary',
        duration: days,
        totalAmount,
        startDate: new Date(startDate).toISOString(),
        endDate: new Date(endDate).toISOString()
      }
    });
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '60px 24px', minHeight: '80vh', display: 'flex', justifyContent: 'center' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '520px', padding: '40px', height: 'fit-content' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <CalendarDays size={32} style={{ color: 'var(--color-accent)' }} />
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: '800' }}>Temporary Parking</h2>
            <p style={{ color: 'var(--color-text-dim)', fontSize: '14px' }}>Flexible daily slot booking rates</p>
          </div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '20px', marginBottom: '32px' }}>
          <span style={{ fontSize: '13px', color: 'var(--color-text-dim)', fontWeight: '600', letterSpacing: '0.5px' }}>RATE SCHEME</span>
          <div style={{ fontSize: '32px', fontWeight: '800', marginTop: '4px', color: '#fff' }}>₹100 <span style={{ fontSize: '16px', fontWeight: '400', color: 'var(--color-text-dim)' }}>/ day</span></div>
        </div>

        {error && (
          <div style={{
            background: 'rgba(255, 23, 68, 0.1)',
            border: '1px solid var(--color-danger)',
            color: 'var(--color-danger)',
            padding: '12px',
            borderRadius: '8px',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '24px'
          }}>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <div style={{ display: 'flex', gap: '16px', marginBottom: '32px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--color-text-dim)' }}>Start Date</label>
            <input 
              type="date" 
              min={todayStr}
              value={startDate} 
              onChange={(e) => setStartDate(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--glass-border)',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '14px'
              }}
            />
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--color-text-dim)' }}>End Date</label>
            <input 
              type="date" 
              min={startDate}
              value={endDate} 
              onChange={(e) => setEndDate(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--glass-border)',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '14px'
              }}
            />
          </div>
        </div>

        {days > 0 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0, 230, 118, 0.05)', border: '1px dashed rgba(0, 230, 118, 0.3)', padding: '16px 20px', borderRadius: '8px', marginBottom: '32px' }}>
            <span style={{ fontSize: '15px', fontWeight: '500', color: 'var(--color-text-dim)' }}>Duration: {days} Day{days > 1 ? 's' : ''}</span>
            <span style={{ fontSize: '22px', fontWeight: '800', color: 'var(--color-accent)' }}>₹{totalAmount}</span>
          </div>
        )}

        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => navigate('/home')} className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>Back</button>
          <button onClick={handleNext} disabled={!!error || days <= 0} className="btn-accent" style={{ flex: 2, justifyContent: 'center' }}>
            Choose Parking Slot <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TemporaryParking;
