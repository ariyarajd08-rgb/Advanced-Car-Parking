import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, LogOut, User, ParkingSquare } from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="glass-panel" style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      margin: '16px 24px',
      padding: '12px 32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
    }}>
      <Link to="/" style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        color: '#fff',
        textDecoration: 'none',
        fontSize: '22px',
        fontWeight: '800',
        letterSpacing: '0.5px'
      }}>
        <ParkingSquare size={28} className="text-gradient-blue" style={{ filter: 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.5))' }} />
        <span>APS <span style={{ fontSize: '12px', fontWeight: '400', color: 'var(--color-primary)', border: '1px solid var(--color-primary)', padding: '2px 6px', borderRadius: '4px', marginLeft: '4px' }}>PRO</span></span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
        <Link to="/" style={{ color: 'var(--color-text-dim)', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }} className="nav-link">Home</Link>
        <a href="#about" style={{ color: 'var(--color-text-dim)', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }} className="nav-link">About</a>
        <a href="#pricing" style={{ color: 'var(--color-text-dim)', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }} className="nav-link">Pricing</a>
        <a href="#contact" style={{ color: 'var(--color-text-dim)', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }} className="nav-link">Contact</a>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {isAuthenticated ? (
          <>
            {user?.role === 'admin' ? (
              <Link to="/admin" className="btn-primary" style={{ padding: '8px 16px', fontSize: '14px' }}>
                <ShieldCheck size={16} />
                Admin Panel
              </Link>
            ) : (
              <Link to="/dashboard" className="btn-secondary" style={{ padding: '8px 16px', fontSize: '14px' }}>
                <User size={16} />
                Dashboard
              </Link>
            )}
            <button onClick={handleLogout} className="btn-secondary" style={{ padding: '8px 16px', fontSize: '14px', border: '1px solid rgba(255, 23, 68, 0.3)', color: 'var(--color-danger)' }}>
              <LogOut size={16} />
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: '#fff', textDecoration: 'none', fontWeight: '600', padding: '8px 16px' }}>Login</Link>
            <Link to="/register" className="btn-primary" style={{ padding: '8px 20px', fontSize: '14px' }}>Register</Link>
          </>
        )}
      </div>

      <style>{`
        .nav-link:hover {
          color: #fff !important;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
