import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Shield, Zap, CheckCircle2, Mail, Phone, MapPin } from 'lucide-react';

const LandingPage = () => {
  return (
    <div style={{ paddingBottom: '80px' }} className="animate-fade-in">
      {/* Hero Section */}
      <header className="container" style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: '40px',
        paddingBottom: '40px'
      }}>
        <div style={{ maxWidth: '550px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(59, 130, 246, 0.1)',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            borderRadius: '20px',
            padding: '6px 16px',
            fontSize: '14px',
            color: 'var(--color-primary)',
            fontWeight: '600',
            marginBottom: '24px'
          }}>
            <Compass size={14} /> Next-Gen Smart Parking System
          </div>
          
          <h1 style={{
            fontSize: '56px',
            lineHeight: '1.1',
            fontWeight: '800',
            marginBottom: '24px',
            letterSpacing: '-1px'
          }}>
            Pre-Book Your <span className="text-gradient-blue">Secure Space</span> In Seconds
          </h1>
          
          <p style={{
            color: 'var(--color-text-dim)',
            fontSize: '18px',
            marginBottom: '36px',
            lineHeight: '1.6'
          }}>
            Experience hassle-free parking. Reserve slots, track availability in real-time, enjoy automated invoice e-bills, and receive smart payment reminders.
          </p>

          <div style={{ display: 'flex', gap: '16px' }}>
            <Link to="/login" className="btn-primary">
              Book Parking Slot <ArrowRight size={18} />
            </Link>
            <a href="#about" className="btn-secondary">Learn More</a>
          </div>
        </div>

        {/* CSS Animated Parking Graphic (Saves loading external heavy images and looks stunning) */}
        <div style={{
          position: 'relative',
          width: '450px',
          height: '400px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }} className="glass-panel neon-glow-blue">
          <div style={{
            width: '90%',
            height: '90%',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px',
            padding: '12px'
          }}>
            {/* Slot A */}
            <div className="slot-visual active" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '12px', border: '2px dashed var(--color-danger)', borderRadius: '8px', background: 'rgba(255, 23, 68, 0.05)' }}>
              <span style={{ fontSize: '12px', color: 'var(--color-danger)', fontWeight: 'bold' }}>Slot L1</span>
              <div className="car-model-graphic" style={{ height: '50px', width: '100%', background: 'linear-gradient(to bottom, #ef4444, #b91c1c)', borderRadius: '6px', position: 'relative', border: '1px solid #7f1d1d' }}>
                <div style={{ position: 'absolute', top: '10%', left: '15%', width: '15%', height: '8%', background: '#fff', borderRadius: '2px' }}></div>
                <div style={{ position: 'absolute', top: '10%', right: '15%', width: '15%', height: '8%', background: '#fff', borderRadius: '2px' }}></div>
              </div>
              <span style={{ fontSize: '10px', color: '#ff1744', textAlign: 'center', fontWeight: '600' }}>BOOKED</span>
            </div>

            {/* Slot B */}
            <div className="slot-visual" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '12px', border: '2px dashed var(--color-accent)', borderRadius: '8px', background: 'rgba(0, 230, 118, 0.05)' }}>
              <span style={{ fontSize: '12px', color: 'var(--color-accent)', fontWeight: 'bold' }}>Slot L2</span>
              <div className="car-anim" style={{ height: '50px', width: '100%', border: '1px dashed rgba(0, 230, 118, 0.3)', borderRadius: '6px' }}></div>
              <span style={{ fontSize: '10px', color: '#00e676', textAlign: 'center', fontWeight: '600' }}>AVAILABLE</span>
            </div>

            {/* Slot C */}
            <div className="slot-visual active" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '12px', border: '2px dashed var(--color-danger)', borderRadius: '8px', background: 'rgba(255, 23, 68, 0.05)' }}>
              <span style={{ fontSize: '12px', color: 'var(--color-danger)', fontWeight: 'bold' }}>Slot L3</span>
              <div className="car-model-graphic" style={{ height: '50px', width: '100%', background: 'linear-gradient(to bottom, #3b82f6, #1d4ed8)', borderRadius: '6px', position: 'relative', border: '1px solid #1e3a8a' }}>
                <div style={{ position: 'absolute', top: '10%', left: '15%', width: '15%', height: '8%', background: '#fff', borderRadius: '2px' }}></div>
                <div style={{ position: 'absolute', top: '10%', right: '15%', width: '15%', height: '8%', background: '#fff', borderRadius: '2px' }}></div>
              </div>
              <span style={{ fontSize: '10px', color: '#ff1744', textAlign: 'center', fontWeight: '600' }}>BOOKED</span>
            </div>

            {/* Row 2 */}
            <div className="slot-visual" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '12px', border: '2px dashed var(--color-accent)', borderRadius: '8px', background: 'rgba(0, 230, 118, 0.05)' }}>
              <span style={{ fontSize: '12px', color: 'var(--color-accent)', fontWeight: 'bold' }}>Slot R1</span>
              <div style={{ height: '50px' }}></div>
              <span style={{ fontSize: '10px', color: '#00e676', textAlign: 'center', fontWeight: '600' }}>AVAILABLE</span>
            </div>
            
            <div className="slot-visual active" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '12px', border: '2px dashed var(--color-danger)', borderRadius: '8px', background: 'rgba(255, 23, 68, 0.05)' }}>
              <span style={{ fontSize: '12px', color: 'var(--color-danger)', fontWeight: 'bold' }}>Slot R2</span>
              <div className="car-model-graphic" style={{ height: '50px', width: '100%', background: 'linear-gradient(to bottom, #10b981, #065f46)', borderRadius: '6px', position: 'relative', border: '1px solid #064e3b' }}>
                <div style={{ position: 'absolute', top: '10%', left: '15%', width: '15%', height: '8%', background: '#fff', borderRadius: '2px' }}></div>
                <div style={{ position: 'absolute', top: '10%', right: '15%', width: '15%', height: '8%', background: '#fff', borderRadius: '2px' }}></div>
              </div>
              <span style={{ fontSize: '10px', color: '#ff1744', textAlign: 'center', fontWeight: '600' }}>BOOKED</span>
            </div>

            <div className="slot-visual" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '12px', border: '2px dashed var(--color-accent)', borderRadius: '8px', background: 'rgba(0, 230, 118, 0.05)' }}>
              <span style={{ fontSize: '12px', color: 'var(--color-accent)', fontWeight: 'bold' }}>Slot R3</span>
              <div style={{ height: '50px' }}></div>
              <span style={{ fontSize: '10px', color: '#00e676', textAlign: 'center', fontWeight: '600' }}>AVAILABLE</span>
            </div>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" style={{ background: 'var(--bg-secondary)', padding: '100px 0', borderTop: '1px solid rgba(255, 255, 255, 0.02)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '40px', fontWeight: '800', marginBottom: '16px' }}>Why Choose <span className="text-gradient-blue">APS Pro</span>?</h2>
            <p style={{ color: 'var(--color-text-dim)', maxWidth: '600px', margin: '0 auto' }}>Explore the features built to make urban parking smooth, secure, and modern.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            <div className="glass-panel" style={{ padding: '32px' }}>
              <Shield size={40} style={{ color: 'var(--color-primary)', marginBottom: '20px' }} />
              <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '12px' }}>Advanced Security</h3>
              <p style={{ color: 'var(--color-text-dim)', fontSize: '15px' }}>Our automated sheds and secured gates ensure only verified vehicles are parked in their designated spaces.</p>
            </div>

            <div className="glass-panel" style={{ padding: '32px' }}>
              <Zap size={40} style={{ color: 'var(--color-accent)', marginBottom: '20px' }} />
              <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '12px' }}>Instant Bookings</h3>
              <p style={{ color: 'var(--color-text-dim)', fontSize: '15px' }}>Select slots interactively with our live grid system. Complete payments and get confirmations instantly.</p>
            </div>

            <div className="glass-panel" style={{ padding: '32px' }}>
              <Compass size={40} style={{ color: 'var(--color-warning)', marginBottom: '20px' }} />
              <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '12px' }}>Smart Reminders</h3>
              <p style={{ color: 'var(--color-text-dim)', fontSize: '15px' }}>Never miss payments. Get automated SMS/Email reminders containing a direct checkout UPI QR code.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" style={{ padding: '100px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '40px', fontWeight: '800', marginBottom: '16px' }}>Transparent <span className="text-gradient-accent">Pricing Plans</span></h2>
            <p style={{ color: 'var(--color-text-dim)', maxWidth: '600px', margin: '0 auto' }}>Choose a scheme that best fits your parking duration requirements.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px', maxWidth: '800px', margin: '0 auto' }}>
            {/* Permanent */}
            <div className="glass-panel glass-panel-hover" style={{ padding: '40px', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
              <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>Permanent Parking</h3>
              <p style={{ color: 'var(--color-text-dim)', fontSize: '14px', marginBottom: '24px' }}>Best for long-term daily parking needs.</p>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '32px' }}>
                <span style={{ fontSize: '40px', fontWeight: '800', color: '#fff' }}>₹1,500</span>
                <span style={{ color: 'var(--color-text-dim)' }}>/ month</span>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '40px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-dim)' }}><CheckCircle2 size={16} style={{ color: 'var(--color-accent)' }} /> 24/7 Shed Access</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-dim)' }}><CheckCircle2 size={16} style={{ color: 'var(--color-accent)' }} /> Grace period of 2-3 days</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-dim)' }}><CheckCircle2 size={16} style={{ color: 'var(--color-accent)' }} /> Automated Monthly reminders</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-dim)' }}><CheckCircle2 size={16} style={{ color: 'var(--color-accent)' }} /> Easy Online Renewal</li>
              </ul>
              <Link to="/login" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Choose Plan</Link>
            </div>

            {/* Temporary */}
            <div className="glass-panel glass-panel-hover" style={{ padding: '40px', border: '1px solid rgba(0, 230, 118, 0.2)' }}>
              <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>Temporary Parking</h3>
              <p style={{ color: 'var(--color-text-dim)', fontSize: '14px', marginBottom: '24px' }}>Ideal for short visits and business trips.</p>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '32px' }}>
                <span style={{ fontSize: '40px', fontWeight: '800', color: '#fff' }}>₹100</span>
                <span style={{ color: 'var(--color-text-dim)' }}>/ day</span>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '40px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-dim)' }}><CheckCircle2 size={16} style={{ color: 'var(--color-accent)' }} /> Selected Slot Booking</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-dim)' }}><CheckCircle2 size={16} style={{ color: 'var(--color-accent)' }} /> Customizable date durations</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-dim)' }}><CheckCircle2 size={16} style={{ color: 'var(--color-accent)' }} /> Instant E-Bill PDF invoice</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-dim)' }}><CheckCircle2 size={16} style={{ color: 'var(--color-accent)' }} /> Cash or Online Payment options</li>
              </ul>
              <Link to="/login" className="btn-accent" style={{ width: '100%', justifyContent: 'center' }}>Choose Plan</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ background: 'var(--bg-secondary)', padding: '100px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.02)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '40px', fontWeight: '800', marginBottom: '16px' }}>Get In Touch</h2>
            <p style={{ color: 'var(--color-text-dim)' }}>Have questions about our smart systems? Reach out to our parking operations team.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--bg-tertiary)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--color-primary)' }}>
                  <Mail size={20} />
                </div>
                <div>
                  <h4 style={{ fontWeight: '600' }}>Email Us</h4>
                  <p style={{ color: 'var(--color-text-dim)', fontSize: '14px' }}>support@advancedparking.com</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--bg-tertiary)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--color-accent)' }}>
                  <Phone size={20} />
                </div>
                <div>
                  <h4 style={{ fontWeight: '600' }}>Call Operations</h4>
                  <p style={{ color: 'var(--color-text-dim)', fontSize: '14px' }}>+91 98765 43210</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--bg-tertiary)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--color-warning)' }}>
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 style={{ fontWeight: '600' }}>HQ Location</h4>
                  <p style={{ color: 'var(--color-text-dim)', fontSize: '14px' }}>Tech Park Gate 4, Bangalore, India</p>
                </div>
              </div>
            </div>

            <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <input type="text" placeholder="Your Name" required style={{ width: '100%', padding: '12px 16px', background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: '#fff', fontSize: '14px' }} />
              <input type="email" placeholder="Your Email" required style={{ width: '100%', padding: '12px 16px', background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: '#fff', fontSize: '14px' }} />
              <textarea placeholder="Message" rows={4} required style={{ width: '100%', padding: '12px 16px', background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: '#fff', fontSize: '14px', resize: 'none' }}></textarea>
              <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }}>Send Inquiry</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
