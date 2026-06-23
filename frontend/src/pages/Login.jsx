import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { KeyRound, Mail, AlertTriangle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loadingLocal, setLoadingLocal] = useState(false);
  const { login, googleLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      return setError('Please enter all fields');
    }
    setError('');
    setLoadingLocal(true);
    try {
      await login(email, password);
      // Success redirects to loading animation page first
      navigate('/loading');
    } catch (err) {
      setError(err.message || 'Invalid credentials');
      setLoadingLocal(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setLoadingLocal(true);
    try {
      // Simulate Google OAuth popup resolving to a user
      const mockGoogleUser = {
        email: 'google-sso-customer@gmail.com',
        name: 'Google Customer',
        googleId: '1092837465201928'
      };
      
      await googleLogin(mockGoogleUser.email, mockGoogleUser.name, mockGoogleUser.googleId);
      navigate('/loading');
    } catch (err) {
      setError(err.message || 'Google SSO failed');
      setLoadingLocal(false);
    }
  };

  const handleAdminQuickFill = () => {
    setEmail('admin@aps.com');
    setPassword('admin123');
  };

  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px'
    }} className="animate-fade-in">
      <div className="glass-panel" style={{
        width: '100%',
        maxWidth: '420px',
        padding: '40px',
        border: '1px solid rgba(255, 255, 255, 0.08)'
      }}>
        <h2 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '8px', textAlign: 'center' }}>Welcome Back</h2>
        <p style={{ color: 'var(--color-text-dim)', textAlign: 'center', fontSize: '14px', marginBottom: '32px' }}>
          Access your Advanced Parking account
        </p>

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
            <AlertTriangle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '14px', fontWeight: '500', color: 'var(--color-text-dim)' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)' }} />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '12px 16px 12px 48px',
                  background: 'var(--bg-tertiary)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '14px'
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ fontSize: '14px', fontWeight: '500', color: 'var(--color-text-dim)' }}>Password</label>
              <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('To reset password, please contact the System Administrator.'); }} style={{ fontSize: '12px', color: 'var(--color-primary)', textDecoration: 'none' }}>Forgot Password?</a>
            </div>
            <div style={{ position: 'relative' }}>
              <KeyRound size={16} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)' }} />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '12px 16px 12px 48px',
                  background: 'var(--bg-tertiary)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '14px'
                }}
              />
            </div>
          </div>

          <button type="submit" className="btn-primary" disabled={loadingLocal} style={{ justifyContent: 'center', width: '100%', marginTop: '8px' }}>
            {loadingLocal ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={{ margin: '24px 0', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--glass-border)' }}></div>
          <span style={{ fontSize: '12px', color: 'var(--color-muted)', fontWeight: '600' }}>OR</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--glass-border)' }}></div>
        </div>

        <button
          onClick={handleGoogleLogin}
          disabled={loadingLocal}
          style={{
            width: '100%',
            padding: '12px',
            background: '#fff',
            color: '#1e293b',
            border: 'none',
            borderRadius: '8px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            fontSize: '14px',
            boxShadow: '0 4px 10px rgba(255, 255, 255, 0.1)',
            transition: 'transform 0.2s'
          }}
          className="google-btn"
        >
          {/* Flat Google Logo Icon */}
          <svg width="18" height="18" viewBox="0 0 18 18">
            <path fill="#EA4335" d="M9 3.6c1.62 0 3.06.56 4.21 1.66l3.15-3.15C14.45.69 11.96 0 9 0 5.48 0 2.44 2.02.94 4.96l3.7 2.87C5.51 5.34 7.07 3.6 9 3.6z"/>
            <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.47h4.84c-.21 1.12-.84 2.07-1.79 2.7l3.7 2.87c2.16-1.99 3.89-4.93 3.89-8.4z"/>
            <path fill="#FBBC05" d="M4.64 10.97c-.24-.71-.38-1.47-.38-2.27s.14-1.56.38-2.27L.94 3.56C.34 4.74 0 6.09 0 7.5s.34 2.76.94 3.94l3.7-2.87z"/>
            <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-3.7-2.87c-1.02.68-2.33 1.09-3.9 1.09-3.41 0-6.3-2.3-7.33-5.4L.94 11.5C2.44 14.44 5.48 18 9 18z"/>
          </svg>
          Sign In with Google
        </button>

        <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '14px', color: 'var(--color-text-dim)' }}>
          Don't have an account? <Link to="/register" style={{ color: 'var(--color-primary)', textDecoration: 'none', fontWeight: '600' }}>Register</Link>
        </div>

        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          <button 
            onClick={handleAdminQuickFill}
            style={{
              background: 'rgba(59, 130, 246, 0.1)',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              borderRadius: '6px',
              color: 'var(--color-primary)',
              fontSize: '11px',
              padding: '4px 10px',
              cursor: 'pointer'
            }}
          >
            Quick Fill Admin Credentials
          </button>
        </div>
      </div>

      <style>{`
        .google-btn:hover {
          transform: translateY(-2px);
          background: #f8fafc !important;
        }
      `}</style>
    </div>
  );
};

export default Login;
