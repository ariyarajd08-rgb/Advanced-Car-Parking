import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ParkingSquare } from 'lucide-react';

const LoadingAnimation = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (user?.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/home');
      }
    }, 5000); // 5 seconds duration

    return () => clearTimeout(timer);
  }, [navigate, user]);

  return (
    <div className="animation-container" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      background: '#060918',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      overflow: 'hidden'
    }}>
      {/* Simulation Stage */}
      <div style={{
        position: 'relative',
        width: '600px',
        height: '300px',
        borderBottom: '4px solid #334155',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'flex-start',
        overflow: 'hidden',
        marginBottom: '40px'
      }}>
        {/* Road Lanes */}
        <div style={{
          position: 'absolute',
          bottom: '0',
          left: '0',
          width: '100%',
          height: '24px',
          background: '#1e293b',
          borderTop: '2px dashed rgba(255,255,255,0.2)'
        }}></div>

        {/* Parking Gate Barrier */}
        <div className="gate-barrier" style={{
          position: 'absolute',
          bottom: '24px',
          left: '260px',
          width: '80px',
          height: '8px',
          background: '#ef4444',
          borderRadius: '4px',
          transformOrigin: 'left center',
          zIndex: 10
        }}></div>

        {/* Gate Post */}
        <div style={{
          position: 'absolute',
          bottom: '24px',
          left: '250px',
          width: '12px',
          height: '40px',
          background: '#64748b',
          borderRadius: '4px'
        }}></div>

        {/* Parking Shed */}
        <div className="parking-shed" style={{
          position: 'absolute',
          bottom: '24px',
          right: '50px',
          width: '140px',
          height: '100px',
          background: 'rgba(30, 41, 59, 0.8)',
          border: '3px solid #3b82f6',
          borderBottom: 'none',
          borderRadius: '8px 8px 0 0',
          zIndex: 2,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end'
        }}>
          {/* Shed Shutter Door */}
          <div className="shed-door" style={{
            width: '100%',
            background: 'linear-gradient(to bottom, #475569, #334155)',
            borderTop: '1px solid #64748b',
            zIndex: 4
          }}></div>
        </div>

        {/* Car Graphic */}
        <div className="moving-car" style={{
          position: 'absolute',
          bottom: '24px',
          width: '90px',
          height: '40px',
          zIndex: 5
        }}>
          {/* Car Body */}
          <div style={{
            position: 'absolute',
            bottom: '8px',
            width: '100%',
            height: '24px',
            background: 'linear-gradient(to right, #3b82f6, #1d4ed8)',
            borderRadius: '12px 16px 4px 4px',
            border: '1px solid #1e40af'
          }}>
            {/* Windshield */}
            <div style={{
              position: 'absolute',
              top: '4px',
              right: '16px',
              width: '18px',
              height: '10px',
              background: '#93c5fd',
              borderRadius: '2px',
              transform: 'skewX(15deg)'
            }}></div>
            {/* Wheels */}
            <div style={{ position: 'absolute', bottom: '-8px', left: '16px', width: '16px', height: '16px', background: '#0f172a', border: '2px solid #64748b', borderRadius: '50%' }}></div>
            <div style={{ position: 'absolute', bottom: '-8px', right: '16px', width: '16px', height: '16px', background: '#0f172a', border: '2px solid #64748b', borderRadius: '50%' }}></div>
          </div>
        </div>
      </div>

      {/* Welcome Logo & Company Name */}
      <div className="logo-appear" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        opacity: 0,
        textAlign: 'center'
      }}>
        <ParkingSquare size={64} className="text-gradient-blue" style={{ marginBottom: '16px', filter: 'drop-shadow(0 0 16px rgba(59,130,246,0.6))' }} />
        <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#fff', marginBottom: '8px' }}>
          Welcome to <span className="text-gradient-blue">Advanced Parking System</span>
        </h2>
        <p style={{ color: 'var(--color-text-dim)', letterSpacing: '2px', fontSize: '12px', fontWeight: '600' }}>
          SECURE • LIVE • AUTO-MANAGED
        </p>
      </div>

      {/* Styled Animations CSS */}
      <style>{`
        /* Stage 1: Car Enters and Gate Opens */
        .moving-car {
          animation: 
            carEnter 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards,
            carIntoShed 1.5s 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }

        .gate-barrier {
          animation: gateOpen 0.8s 1.0s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }

        /* Stage 2: Shed door closes */
        .shed-door {
          height: 0%;
          animation: doorClose 0.8s 3.0s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }

        /* Stage 3: Logo and text appears */
        .logo-appear {
          animation: logoFadeIn 1.2s 3.5s ease-out forwards;
        }

        @keyframes carEnter {
          0% { left: -100px; }
          100% { left: 160px; } /* Wait before the gate */
        }

        @keyframes gateOpen {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(-75deg); }
        }

        @keyframes carIntoShed {
          0% { left: 160px; }
          100% { left: 430px; opacity: 0.8; } /* Parks in shed */
        }

        @keyframes doorClose {
          0% { height: 0%; }
          100% { height: 100%; }
        }

        @keyframes logoFadeIn {
          0% { opacity: 0; transform: scale(0.9); }
          100% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default LoadingAnimation;
