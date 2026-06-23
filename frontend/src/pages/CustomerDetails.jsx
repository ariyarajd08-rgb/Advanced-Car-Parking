import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { UserCheck, ArrowRight, AlertCircle } from 'lucide-react';

const CustomerDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingInputs = location.state;

  const [form, setForm] = useState({
    customerName: '',
    phoneNumber: '',
    address: '',
    carCompany: '',
    carModel: '',
    vehicleNumber: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!bookingInputs) {
      navigate('/home');
    }
  }, [bookingInputs, navigate]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {
    const newErrors = {};
    
    // Required fields check
    if (!form.customerName.trim()) newErrors.customerName = 'First name/Full name is required';
    if (!form.address.trim()) newErrors.address = 'Address is required';
    if (!form.carCompany.trim()) newErrors.carCompany = 'Car company is required';
    if (!form.carModel.trim()) newErrors.carModel = 'Car model is required';

    // Phone: must contain exactly 10 digits
    const phoneDigits = form.phoneNumber.replace(/\D/g, '');
    if (phoneDigits.length !== 10) {
      newErrors.phoneNumber = 'Phone number must contain exactly 10 digits';
    }

    // Vehicle Number Validation: e.g. alphanumeric check between 4 and 12 chars
    const vehicleRegex = /^[a-zA-Z0-9\-\s]{4,15}$/;
    if (!form.vehicleNumber.trim()) {
      newErrors.vehicleNumber = 'Vehicle number is required';
    } else if (!vehicleRegex.test(form.vehicleNumber.trim())) {
      newErrors.vehicleNumber = 'Invalid vehicle number format (Alphanumeric, 4-15 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      navigate('/booking/summary', {
        state: {
          ...bookingInputs,
          ...form
        }
      });
    }
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '60px 24px', minHeight: '80vh', display: 'flex', justifyContent: 'center' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '600px', padding: '40px', height: 'fit-content' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
          <UserCheck size={32} style={{ color: 'var(--color-primary)' }} />
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: '800' }}>Customer Details</h2>
            <p style={{ color: 'var(--color-text-dim)', fontSize: '14px' }}>Fill in owner and vehicle information</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="grid-2" style={{ gap: '20px' }}>
            {/* Customer Name */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--color-text-dim)' }}>First / Full Name</label>
              <input
                type="text"
                name="customerName"
                value={form.customerName}
                onChange={handleChange}
                placeholder="Enter Name"
                style={{
                  padding: '12px 16px',
                  background: 'var(--bg-tertiary)',
                  border: errors.customerName ? '1px solid var(--color-danger)' : '1px solid var(--glass-border)',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '14px'
                }}
              />
              {errors.customerName && <span style={{ color: 'var(--color-danger)', fontSize: '11px' }}>{errors.customerName}</span>}
            </div>

            {/* Phone Number */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--color-text-dim)' }}>Phone Number (10 digits)</label>
              <input
                type="text"
                name="phoneNumber"
                maxLength={10}
                value={form.phoneNumber}
                onChange={handleChange}
                placeholder="9876543210"
                style={{
                  padding: '12px 16px',
                  background: 'var(--bg-tertiary)',
                  border: errors.phoneNumber ? '1px solid var(--color-danger)' : '1px solid var(--glass-border)',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '14px'
                }}
              />
              {errors.phoneNumber && <span style={{ color: 'var(--color-danger)', fontSize: '11px' }}>{errors.phoneNumber}</span>}
            </div>
          </div>

          {/* Address */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--color-text-dim)' }}>Address</label>
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Home or Office Address"
              style={{
                padding: '12px 16px',
                background: 'var(--bg-tertiary)',
                border: errors.address ? '1px solid var(--color-danger)' : '1px solid var(--glass-border)',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '14px'
              }}
            />
            {errors.address && <span style={{ color: 'var(--color-danger)', fontSize: '11px' }}>{errors.address}</span>}
          </div>

          <div style={{ borderBottom: '1px solid var(--glass-border)', margin: '10px 0' }}></div>
          <h4 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--color-primary)' }}>Vehicle Information</h4>

          <div className="grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
            {/* Car Company */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--color-text-dim)' }}>Car Company</label>
              <input
                type="text"
                name="carCompany"
                value={form.carCompany}
                onChange={handleChange}
                placeholder="Toyota"
                style={{
                  padding: '12px 16px',
                  background: 'var(--bg-tertiary)',
                  border: errors.carCompany ? '1px solid var(--color-danger)' : '1px solid var(--glass-border)',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '13px'
                }}
              />
              {errors.carCompany && <span style={{ color: 'var(--color-danger)', fontSize: '11px' }}>{errors.carCompany}</span>}
            </div>

            {/* Car Model */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--color-text-dim)' }}>Car Model</label>
              <input
                type="text"
                name="carModel"
                value={form.carModel}
                onChange={handleChange}
                placeholder="Fortuner"
                style={{
                  padding: '12px 16px',
                  background: 'var(--bg-tertiary)',
                  border: errors.carModel ? '1px solid var(--color-danger)' : '1px solid var(--glass-border)',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '13px'
                }}
              />
              {errors.carModel && <span style={{ color: 'var(--color-danger)', fontSize: '11px' }}>{errors.carModel}</span>}
            </div>

            {/* Vehicle Number */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--color-text-dim)' }}>Vehicle Number</label>
              <input
                type="text"
                name="vehicleNumber"
                value={form.vehicleNumber}
                onChange={handleChange}
                placeholder="KA-01-MJ-1234"
                style={{
                  padding: '12px 16px',
                  background: 'var(--bg-tertiary)',
                  border: errors.vehicleNumber ? '1px solid var(--color-danger)' : '1px solid var(--glass-border)',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '13px'
                }}
              />
              {errors.vehicleNumber && <span style={{ color: 'var(--color-danger)', fontSize: '11px' }}>{errors.vehicleNumber}</span>}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
            <button type="button" onClick={() => navigate(-1)} className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>Back</button>
            <button type="submit" className="btn-primary" style={{ flex: 2, justifyContent: 'center' }}>
              Booking Summary <ArrowRight size={18} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomerDetails;
