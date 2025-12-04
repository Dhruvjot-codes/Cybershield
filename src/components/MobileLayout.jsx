import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Home, ShieldAlert, FileText, User, Menu } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import OfflineAlert from './OfflineAlert';

const MobileLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();

  // Hide bottom nav on login/register/welcome pages
  const hideNav = ['/', '/register', '/login', '/welcome'].includes(location.pathname);

  return (
    <div className="mobile-container">
      <OfflineAlert />
      <header className="app-header">
        <div className="logo">
          <ShieldAlert size={24} color="#fff" />
          <span style={{ marginLeft: '8px', fontWeight: 'bold', color: '#fff' }}>CyberShield</span>
        </div>
        {!hideNav && <Menu size={24} color="#fff" />}
      </header>

      <main className="app-content">
        <Outlet />
      </main>

      {!hideNav && (
        <nav className="bottom-nav">
          <button onClick={() => navigate('/dashboard')} className={location.pathname === '/dashboard' ? 'active' : ''}>
            <Home size={24} />
            <span>{t('home')}</span>
          </button>
          <button onClick={() => navigate('/alerts')} className={location.pathname === '/alerts' ? 'active' : ''}>
            <ShieldAlert size={24} />
            <span>{t('alerts')}</span>
          </button>
          <button onClick={() => navigate('/awareness')} className={location.pathname === '/awareness' ? 'active' : ''}>
            <FileText size={24} />
            <span>{t('help')}</span>
          </button>
          <button onClick={() => navigate('/profile')} className={location.pathname === '/profile' ? 'active' : ''}>
            <User size={24} />
            <span>{t('profile')}</span>
          </button>
        </nav>
      )}

      <style>{`
        .mobile-container {
          display: flex;
          flex-direction: column;
          height: 100vh;
          background-color: #F5F7FA;
        }
        .app-header {
          background-color: var(--primary-color);
          padding: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          z-index: 10;
        }
        .logo {
          display: flex;
          align-items: center;
        }
        .app-content {
          flex: 1;
          overflow-y: auto;
          padding: 16px;
          padding-bottom: 80px; /* Space for bottom nav */
        }
        .bottom-nav {
          position: fixed;
          bottom: 0;
          width: 100%;
          max-width: 480px;
          background-color: white;
          display: flex;
          justify-content: space-around;
          padding: 12px 0;
          box-shadow: 0 -2px 10px rgba(0,0,0,0.05);
          border-top: 1px solid #eee;
        }
        .bottom-nav button {
          background: none;
          border: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          color: #888;
          font-size: 12px;
          gap: 4px;
        }
        .bottom-nav button.active {
          color: var(--primary-color);
        }
      `}</style>
    </div>
  );
};

export default MobileLayout;
