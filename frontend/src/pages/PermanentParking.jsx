import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarRange, ArrowRight, ShieldCheck } from 'lucide-react';

const PermanentParking = () => {
  const [months, setMonths] = useState(1);
  const navigate = useNavigate();

  const pricePerMonth = 1500;
  const totalAmount = months * pricePerMonth;

  const handleNext = () => {
    const startDate = new Date();
    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + Number(months));

    navigate('/booking/blueprint', {
      state: {
        parkingType: 'permanent',
        duration: months,
        totalAmount,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString()
      }
    });
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '60px 24px', minHeight: '80vh', display: 'flex', justifyContent: 'center' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '520px', padding: '40px', height: 'fit-content' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <CalendarRange size={32} style={{ color: 'var(--color-primary)' }} />
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: '800' }}>Permanent Parking</h2>
            <p style={{ color: 'var(--color-text-dim)', fontSize: '14px' }}>Dedicate a slot with flat monthly pricing</p>
          </div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '20px', marginBottom: '32px' }}>
          <span style={{ fontSize: '13px', color: 'var(--color-text-dim)', fontWeight: '600', letterSpacing: '0.5px' }}>RATE SCHEME</span>
          <div style={{ fontSize: '32px', fontWeight: '800', marginTop: '4px', color: '#fff' }}>₹1,500 <span style={{ fontSize: '16px', fontWeight: '400', color: 'var(--color-text-dim)' }}>/ month</span></div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '32px' }}>
          <label style={{ fontSize: '14px', fontWeight: '600', color: 'var(--color-text-dim)' }}>Number of Months</label>
          <select 
            value={months} 
            onChange={(e) => setMonths(Number(e.target.value))}
            style={{
              width: '100%',
              padding: '12px 16px',
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--glass-border)',
              borderRadius: '8px',
              color: '#fff',
              fontSize: '15px',
              cursor: 'pointer'
            }}
          >
            {[1, 2, 3, 4, 5, 6, 12, 24].map((m) => (
              <option key={m} value={m} style={{ background: 'var(--bg-tertiary)' }}>{m} Month{m > 1 ? 's' : ''}</option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(59, 130, 246, 0.05)', border: '1px dashed rgba(59, 130, 246, 0.3)', padding: '16px 20px', borderRadius: '8px', marginBottom: '32px' }}>
          <span style={{ fontSize: '15px', fontWeight: '500', color: 'var(--color-text-dim)' }}>Calculated Total Amount:</span>
          <span style={{ fontSize: '22px', fontWeight: '800', color: 'var(--color-primary)' }}>₹{totalAmount}</span>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => navigate('/home')} className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>Back</button>
          <button onClick={handleNext} className="btn-primary" style={{ flex: 2, justifyContent: 'center' }}>
            Choose Parking Slot <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PermanentParking;
