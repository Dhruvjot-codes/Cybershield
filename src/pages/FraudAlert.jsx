import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useUser } from '../context/UserContext';
import { mockAlerts } from '../services/mockData';
import { AlertTriangle, ShieldAlert, Phone, Lock } from 'lucide-react';

const FraudAlert = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { toggleFreeze } = useUser();

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'var(--danger)';
      case 'medium': return 'var(--warning)';
      case 'low': return 'var(--success)';
      default: return '#ccc';
    }
  };

  return (
    <div className="alerts-container">
      <div className="page-header">
        <h2>{t('alerts')}</h2>
      </div>

      <div className="alerts-list">
        {mockAlerts.map((alert) => (
          <div key={alert.id} className="alert-card" style={{ borderLeft: `4px solid ${getSeverityColor(alert.severity)}` }}>
            <div className="alert-header">
              <div className="alert-title">
                <AlertTriangle size={20} color={getSeverityColor(alert.severity)} />
                <h3>{alert.title}</h3>
              </div>
              <span className="alert-date">{alert.date}</span>
            </div>
            <p className="alert-msg">{alert.message}</p>

            <div className="alert-actions">
              <button className="action-btn freeze" onClick={() => {
                toggleFreeze();
                alert(t('accountFrozen'));
              }}>
                <Lock size={16} />
                {t('freezeAccount')}
              </button>
              <button className="action-btn report" onClick={() => navigate('/complaint')}>
                <ShieldAlert size={16} />
                {t('reportFraud')}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="instant-alert-demo">
        <p>Simulate Instant Alert Popup</p>
        <button className="demo-btn" onClick={() => {
          if (window.confirm(`${t('alertTitle')}\n${t('alertMessage')}`)) {
            navigate('/complaint');
          }
        }}>
          Trigger Alert
        </button>
      </div>

      <style>{`
        .alerts-container {
          padding-bottom: 20px;
        }
        .page-header {
          margin-bottom: 20px;
        }
        .page-header h2 {
          color: var(--primary-color);
        }
        .alert-card {
          background: white;
          border-radius: 8px;
          padding: 16px;
          margin-bottom: 16px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }
        .alert-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }
        .alert-title {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .alert-title h3 {
          font-size: 16px;
          margin: 0;
        }
        .alert-date {
          font-size: 12px;
          color: #888;
        }
        .alert-msg {
          color: #555;
          font-size: 14px;
          margin-bottom: 16px;
        }
        .alert-actions {
          display: flex;
          gap: 12px;
        }
        .action-btn {
          flex: 1;
          padding: 8px;
          border-radius: 6px;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 600;
        }
        .action-btn.freeze {
          background-color: #FFF3E0;
          color: #E65100;
        }
        .action-btn.report {
          background-color: #FFEBEE;
          color: #C62828;
        }
        .instant-alert-demo {
          margin-top: 40px;
          text-align: center;
          padding: 20px;
          background: #E3F2FD;
          border-radius: 12px;
        }
        .demo-btn {
          background-color: var(--danger);
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 24px;
          font-weight: bold;
          margin-top: 8px;
        }
      `}</style>
    </div>
  );
};

export default FraudAlert;
