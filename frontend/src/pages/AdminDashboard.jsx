import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import {
  TrendingUp,
  Users,
  Grid,
  CheckCircle,
  Clock,
  AlertOctagon,
  Trash2,
  PlusCircle,
  Bell,
  RefreshCw
} from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalSlots: 0,
    availableSlots: 0,
    occupiedSlots: 0,
    totalRevenue: 0,
    totalCustomers: 0,
    pendingPayments: 0,
    overduePayments: 0
  });

  const [bookings, setBookings] = useState([]);
  const [slots, setSlots] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [newSlotNumber, setNewSlotNumber] = useState('');
  
  const [activeTab, setActiveTab] = useState('bookings'); // bookings, slots, customers
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const [statsData, bookingsData, slotsData, customersData] = await Promise.all([
        api.getAdminStats(),
        api.getAllBookings(),
        api.getSlots(),
        api.getAllCustomers()
      ]);
      
      setStats(statsData);
      setBookings(bookingsData);
      setSlots(slotsData);
      setCustomers(customersData);
    } catch (err) {
      console.error(err);
      alert('Failed to load admin panel data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleConfirmCash = async (bookingId) => {
    if (!window.confirm(`Confirm receipt of cash payment for booking ${bookingId}?`)) return;
    setActionLoading(true);
    try {
      await api.confirmCashPayment(bookingId);
      alert('Payment confirmed successfully!');
      loadData();
    } catch (err) {
      alert(err.message || 'Verification failed.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleAddSlot = async (e) => {
    e.preventDefault();
    if (!newSlotNumber.trim()) return;
    setActionLoading(true);
    try {
      await api.addSlot(newSlotNumber.trim());
      alert(`Slot ${newSlotNumber} added!`);
      setNewSlotNumber('');
      loadData();
    } catch (err) {
      alert(err.message || 'Add slot failed.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleRemoveSlot = async (slotNumber) => {
    if (!window.confirm(`Are you sure you want to remove Slot ${slotNumber}?`)) return;
    setActionLoading(true);
    try {
      await api.removeSlot(slotNumber);
      alert(`Slot ${slotNumber} removed!`);
      loadData();
    } catch (err) {
      alert(err.message || 'Remove slot failed.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleToggleMaintenance = async (slotNumber, currentStatus) => {
    const nextStatus = currentStatus === 'maintenance' ? 'available' : 'maintenance';
    setActionLoading(true);
    try {
      await api.forceUpdateSlotStatus(slotNumber, nextStatus);
      loadData();
    } catch (err) {
      alert(err.message || 'Status toggle failed.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleTriggerReminders = async () => {
    setActionLoading(true);
    try {
      const res = await api.triggerReminders();
      alert(`Reminder scan complete!\nNotifications Sent: ${res.remindersSentCount}`);
      loadData();
    } catch (err) {
      alert(err.message || 'Trigger reminders failed.');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px', minHeight: '90vh' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h2 style={{ fontSize: '32px', fontWeight: '800' }}>Admin Dashboard</h2>
          <p style={{ color: 'var(--color-text-dim)', fontSize: '14px' }}>Control and analyze parking operations globally</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={handleTriggerReminders} disabled={actionLoading} className="btn-primary" style={{ background: 'linear-gradient(135deg, #ffd600, #f59e0b)', color: '#000' }}>
            <Bell size={16} /> Run Reminders Scan
          </button>
          <button onClick={loadData} className="btn-secondary">
            <RefreshCw size={14} /> Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '100px', color: 'var(--color-text-dim)' }}>Loading Admin Data...</div>
      ) : (
        <>
          {/* Metrics Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '40px' }}>
            {/* Revenue */}
            <div className="glass-panel" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-accent)' }}>
                <span style={{ fontSize: '13px', fontWeight: 'bold' }}>TOTAL REVENUE</span>
                <TrendingUp size={20} />
              </div>
              <h3 style={{ fontSize: '28px', fontWeight: '800', marginTop: '12px' }}>₹{stats.totalRevenue}</h3>
            </div>

            {/* Customers */}
            <div className="glass-panel" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-primary)' }}>
                <span style={{ fontSize: '13px', fontWeight: 'bold' }}>ACTIVE CUSTOMERS</span>
                <Users size={20} />
              </div>
              <h3 style={{ fontSize: '28px', fontWeight: '800', marginTop: '12px' }}>{stats.totalCustomers}</h3>
            </div>

            {/* Slots Occupied */}
            <div className="glass-panel" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text)' }}>
                <span style={{ fontSize: '13px', fontWeight: 'bold' }}>SLOT ACCUPANCY</span>
                <Grid size={20} />
              </div>
              <h3 style={{ fontSize: '24px', fontWeight: '800', marginTop: '12px' }}>
                {stats.occupiedSlots} <span style={{ fontSize: '14px', fontWeight: 'normal', color: 'var(--color-text-dim)' }}>/ {stats.totalSlots} Slots</span>
              </h3>
            </div>

            {/* Overdues */}
            <div className="glass-panel" style={{ padding: '20px', border: stats.overduePayments > 0 ? '1px solid rgba(255,23,68,0.3)' : '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: stats.overduePayments > 0 ? 'var(--color-danger)' : 'var(--color-warning)' }}>
                <span style={{ fontSize: '13px', fontWeight: 'bold' }}>OVERDUE PAYMENTS</span>
                <AlertOctagon size={20} />
              </div>
              <h3 style={{ fontSize: '28px', fontWeight: '800', marginTop: '12px' }}>{stats.overduePayments}</h3>
            </div>
          </div>

          {/* Form & Tab Navigation */}
          <div style={{ display: 'flex', gap: '32px', marginBottom: '24px', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => setActiveTab('bookings')} className={activeTab === 'bookings' ? 'btn-primary' : 'btn-secondary'} style={{ padding: '8px 16px', fontSize: '13px' }}>Bookings</button>
              <button onClick={() => setActiveTab('slots')} className={activeTab === 'slots' ? 'btn-primary' : 'btn-secondary'} style={{ padding: '8px 16px', fontSize: '13px' }}>Parking Slots</button>
              <button onClick={() => setActiveTab('customers')} className={activeTab === 'customers' ? 'btn-primary' : 'btn-secondary'} style={{ padding: '8px 16px', fontSize: '13px' }}>Customers</button>
            </div>

            {/* Quick Add Slot Form */}
            {activeTab === 'slots' && (
              <form onSubmit={handleAddSlot} style={{ display: 'flex', gap: '8px', marginLeft: 'auto' }}>
                <input 
                  type="text" 
                  placeholder="New Slot e.g. L21" 
                  value={newSlotNumber} 
                  onChange={(e) => setNewSlotNumber(e.target.value)} 
                  required
                  style={{ padding: '8px 12px', background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)', borderRadius: '6px', color: '#fff', fontSize: '13px' }}
                />
                <button type="submit" disabled={actionLoading} className="btn-accent" style={{ padding: '8px 12px', fontSize: '13px' }}>
                  <PlusCircle size={14} /> Add Slot
                </button>
              </form>
            )}
          </div>

          {/* Panels list details */}
          <div className="glass-panel" style={{ padding: '24px', border: '1px solid var(--glass-border)', overflowX: 'auto' }}>
            {activeTab === 'bookings' && (
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--glass-border)', color: 'var(--color-text-dim)' }}>
                    <th style={{ padding: '12px' }}>Booking ID</th>
                    <th style={{ padding: '12px' }}>Customer</th>
                    <th style={{ padding: '12px' }}>Slot</th>
                    <th style={{ padding: '12px' }}>Type</th>
                    <th style={{ padding: '12px' }}>Amount</th>
                    <th style={{ padding: '12px' }}>Method</th>
                    <th style={{ padding: '12px' }}>Status</th>
                    <th style={{ padding: '12px', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                      <td style={{ padding: '12px', fontWeight: 'bold' }}>{b.bookingId}</td>
                      <td style={{ padding: '12px' }}>{b.customerName}<br/><span style={{ fontSize: '11px', color: 'var(--color-muted)' }}>{b.phoneNumber}</span></td>
                      <td style={{ padding: '12px', color: 'var(--color-accent)', fontWeight: 'bold' }}>{b.slotNumber}</td>
                      <td style={{ padding: '12px', textTransform: 'capitalize' }}>{b.parkingType}</td>
                      <td style={{ padding: '12px', fontWeight: 'bold' }}>₹{b.totalAmount}</td>
                      <td style={{ padding: '12px', textTransform: 'uppercase' }}>{b.paymentMethod}</td>
                      <td style={{ padding: '12px' }}>
                        <span style={{
                          padding: '2px 6px',
                          borderRadius: '4px',
                          fontSize: '11px',
                          fontWeight: 'bold',
                          background: b.paymentStatus === 'paid' ? 'rgba(0, 230, 118, 0.1)' : (b.paymentStatus === 'overdue' ? 'rgba(255,23,68,0.1)' : 'rgba(245,158,11,0.1)'),
                          color: b.paymentStatus === 'paid' ? '#00e676' : (b.paymentStatus === 'overdue' ? '#ff1744' : 'var(--color-warning)')
                        }}>{b.paymentStatus.toUpperCase()}</span>
                      </td>
                      <td style={{ padding: '12px', textAlign: 'right' }}>
                        {b.paymentStatus === 'pending' && b.paymentMethod === 'cash' && (
                          <button onClick={() => handleConfirmCash(b.bookingId)} className="btn-accent" style={{ padding: '6px 12px', fontSize: '12px' }}>
                            Mark Paid
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeTab === 'slots' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '12px' }}>
                {slots.map(s => {
                  const isMaintenance = s.status === 'maintenance';
                  const isBooked = s.status === 'booked';
                  return (
                    <div key={s._id} style={{
                      border: '1px solid var(--glass-border)',
                      borderRadius: '8px',
                      padding: '12px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      background: isMaintenance ? 'rgba(117,117,117,0.05)' : (isBooked ? 'rgba(255,23,68,0.02)' : 'rgba(0,230,118,0.02)')
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: '800', color: isMaintenance ? '#757575' : (isBooked ? '#ff1744' : '#00e676') }}>{s.slotNumber}</span>
                        <button onClick={() => handleRemoveSlot(s.slotNumber)} disabled={isBooked} style={{ background: 'transparent', border: 'none', color: isBooked ? 'var(--color-muted)' : 'var(--color-danger)', cursor: isBooked ? 'not-allowed' : 'pointer' }}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--color-text-dim)' }}>
                        Status: <span style={{ textTransform: 'capitalize', fontWeight: 'bold' }}>{s.status}</span>
                      </div>
                      <button 
                        onClick={() => handleToggleMaintenance(s.slotNumber, s.status)}
                        disabled={isBooked}
                        className="btn-secondary" 
                        style={{ padding: '4px', fontSize: '10px', justifyContent: 'center', width: '100%', border: '1px solid rgba(255,255,255,0.08)' }}
                      >
                        {isMaintenance ? 'Make Active' : 'Block Slot'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === 'customers' && (
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--glass-border)', color: 'var(--color-text-dim)' }}>
                    <th style={{ padding: '12px' }}>Name</th>
                    <th style={{ padding: '12px' }}>Email</th>
                    <th style={{ padding: '12px' }}>Google User</th>
                    <th style={{ padding: '12px' }}>Joined Date</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map(c => (
                    <tr key={c._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                      <td style={{ padding: '12px', fontWeight: 'bold' }}>{c.name}</td>
                      <td style={{ padding: '12px' }}>{c.email}</td>
                      <td style={{ padding: '12px' }}>{c.googleId ? 'Yes' : 'No'}</td>
                      <td style={{ padding: '12px' }}>{new Date(c.createdAt || Date.now()).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
