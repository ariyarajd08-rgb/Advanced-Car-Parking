import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import { RefreshCw, ArrowRight, ShieldCheck } from 'lucide-react';

const Blueprint = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Retrieve booking inputs passed from Permanent/Temporary page
  const bookingInputs = location.state;

  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchSlots = async () => {
    try {
      const data = await api.getSlots();
      setSlots(data);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Failed to fetch real-time slot layout.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!bookingInputs) {
      // If direct navigation, boot back to home
      navigate('/home');
      return;
    }
    fetchSlots();

    // Live update slot status: poll every 3 seconds
    const interval = setInterval(fetchSlots, 3000);
    return () => clearInterval(interval);
  }, [bookingInputs, navigate]);

  const handleSlotClick = (slot) => {
    if (slot.status === 'booked' || slot.status === 'maintenance') {
      return; // disabled
    }
    setSelectedSlot(slot.slotNumber);
  };

  const handleNext = () => {
    if (!selectedSlot) return;
    
    navigate('/booking/details', {
      state: {
        ...bookingInputs,
        slotNumber: selectedSlot
      }
    });
  };

  // Helper to color code slots based on status
  const getSlotColor = (slot) => {
    if (slot.slotNumber === selectedSlot) return '#ffd600'; // Yellow = Selected
    
    switch (slot.status) {
      case 'available':
        return '#00e676'; // Green = Available
      case 'booked':
        return '#ff1744'; // Red = Booked
      case 'maintenance':
        return '#757575'; // Grey = Maintenance
      default:
        return '#00e676';
    }
  };

  const leftSlots = slots.filter(s => s.slotNumber.startsWith('L')).sort((a,b) => {
    return parseInt(a.slotNumber.slice(1)) - parseInt(b.slotNumber.slice(1));
  });

  const rightSlots = slots.filter(s => s.slotNumber.startsWith('R')).sort((a,b) => {
    return parseInt(a.slotNumber.slice(1)) - parseInt(b.slotNumber.slice(1));
  });

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px', minHeight: '90vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h2 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '8px' }}>Parking Shed Blueprint</h2>
        <p style={{ color: 'var(--color-text-dim)', fontSize: '14px' }}>
          Select an available slot (<span style={{ color: '#00e676', fontWeight: '600' }}>Green</span>). Red slots are booked. Yellow shows your selection.
        </p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '24px' }}>
        <button onClick={fetchSlots} className="btn-secondary" style={{ padding: '8px 16px', fontSize: '13px' }}>
          <RefreshCw size={14} /> Refresh Grid
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--color-text-dim)' }}>Loading Blueprint layout...</div>
      ) : error ? (
        <div style={{ textAlign: 'center', color: 'var(--color-danger)', padding: '40px' }}>{error}</div>
      ) : (
        <div className="glass-panel" style={{
          padding: '40px',
          maxWidth: '850px',
          margin: '0 auto',
          border: '1px solid rgba(255, 255, 255, 0.05)'
        }}>
          {/* Main Grid Wrapper: Left Slots | Center Road | Right Slots */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 80px 1fr',
            gap: '10px',
            background: '#040713',
            border: '2px solid var(--bg-tertiary)',
            borderRadius: '12px',
            padding: '24px 12px',
            position: 'relative'
          }}>
            {/* Left Column (L1 to L20) */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '10px'
            }}>
              {leftSlots.map((slot) => {
                const isSelectable = slot.status !== 'booked' && slot.status !== 'maintenance';
                return (
                  <div
                    key={slot._id || slot.slotNumber}
                    onClick={() => handleSlotClick(slot)}
                    style={{
                      height: '50px',
                      border: `2px dashed ${getSlotColor(slot)}`,
                      borderRadius: '6px',
                      background: slot.slotNumber === selectedSlot ? 'rgba(255, 214, 0, 0.08)' : 'rgba(255,255,255,0.01)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: isSelectable ? 'pointer' : 'not-allowed',
                      fontWeight: 'bold',
                      color: getSlotColor(slot),
                      fontSize: '13px',
                      transition: 'all 0.2s ease',
                      position: 'relative'
                    }}
                    className={isSelectable ? 'slot-btn' : ''}
                  >
                    {slot.slotNumber}
                    {slot.status === 'booked' && (
                      <span style={{ position: 'absolute', bottom: '2px', fontSize: '8px', color: '#ff1744', fontWeight: 'bold' }}>OCCUPIED</span>
                    )}
                    {slot.status === 'maintenance' && (
                      <span style={{ position: 'absolute', bottom: '2px', fontSize: '8px', color: '#757575', fontWeight: 'bold' }}>BLOCKED</span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Center Road */}
            <div style={{
              background: '#1e293b',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-around',
              alignItems: 'center',
              borderLeft: '2px solid #475569',
              borderRight: '2px solid #475569',
              padding: '10px 0',
              position: 'relative'
            }}>
              {/* Road Markings */}
              {[...Array(6)].map((_, i) => (
                <div key={i} style={{ width: '4px', height: '24px', background: '#e2e8f0', opacity: 0.3 }}></div>
              ))}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%) rotate(-90deg)',
                color: '#64748b',
                fontSize: '11px',
                fontWeight: 'bold',
                letterSpacing: '3px'
              }}>
                ROAD
              </div>
            </div>

            {/* Right Column (R1 to R20) */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '10px'
            }}>
              {rightSlots.map((slot) => {
                const isSelectable = slot.status !== 'booked' && slot.status !== 'maintenance';
                return (
                  <div
                    key={slot._id || slot.slotNumber}
                    onClick={() => handleSlotClick(slot)}
                    style={{
                      height: '50px',
                      border: `2px dashed ${getSlotColor(slot)}`,
                      borderRadius: '6px',
                      background: slot.slotNumber === selectedSlot ? 'rgba(255, 214, 0, 0.08)' : 'rgba(255,255,255,0.01)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: isSelectable ? 'pointer' : 'not-allowed',
                      fontWeight: 'bold',
                      color: getSlotColor(slot),
                      fontSize: '13px',
                      transition: 'all 0.2s ease',
                      position: 'relative'
                    }}
                    className={isSelectable ? 'slot-btn' : ''}
                  >
                    {slot.slotNumber}
                    {slot.status === 'booked' && (
                      <span style={{ position: 'absolute', bottom: '2px', fontSize: '8px', color: '#ff1744', fontWeight: 'bold' }}>OCCUPIED</span>
                    )}
                    {slot.status === 'maintenance' && (
                      <span style={{ position: 'absolute', bottom: '2px', fontSize: '8px', color: '#757575', fontWeight: 'bold' }}>BLOCKED</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Color Legend */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '24px',
            marginTop: '32px',
            fontSize: '13px',
            color: 'var(--color-text-dim)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: '#00e676' }}></div> Available
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: '#ff1744' }}></div> Booked
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: '#ffd600' }}></div> Selected
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: '#757575' }}></div> Maintenance
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '40px' }}>
            <button onClick={() => navigate(-1)} className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>Back</button>
            <button
              onClick={handleNext}
              disabled={!selectedSlot}
              className="btn-primary"
              style={{ flex: 2, justifyContent: 'center' }}
            >
              Confirm Selection & Proceed <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      <style>{`
        .slot-btn:hover {
          transform: scale(1.03);
          background: rgba(255, 255, 255, 0.05) !important;
          box-shadow: 0 0 10px rgba(255,255,255,0.05);
        }
      `}</style>
    </div>
  );
};

export default Blueprint;
