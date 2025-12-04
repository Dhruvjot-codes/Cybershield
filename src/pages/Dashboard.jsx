import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useUser } from '../context/UserContext';
import { mockTransactions } from '../services/mockData';
import { Shield, AlertTriangle, Lock, FileText, ChevronRight } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { user, toggleFreeze } = useUser();

  const handleFreeze = () => {
    toggleFreeze();
    alert(!user.isFrozen ? t('accountFrozen') : "Account Unfrozen");
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'var(--success)';
    if (score >= 50) return 'var(--warning)';
    return 'var(--danger)';
  };

  return (
    <div className="dashboard-container">
      <div className="welcome-bar">
        <div>
          <p style={{ fontSize: '14px', color: '#ccc' }}>{t('welcome')},</p>
          <h3>{user.name}</h3>
        </div>
        <div className="bank-badge">{user.bank}</div>
      </div>

      <div className="score-card">
        <div className="score-circle" style={{ borderColor: getScoreColor(user.safetyScore) }}>
          <span className="score-val" style={{ color: getScoreColor(user.safetyScore) }}>
            {user.safetyScore}
          </span>
          <span className="score-label">Safe</span>
        </div>
        <div className="score-info">
          <h4>{t('safetyScore')}</h4>
          <p>Your account is secure. Keep it up!</p>
        </div>
      </div>

      <div className="quick-actions">
        <button className={`action-btn ${user.isFrozen ? 'frozen' : ''}`} onClick={handleFreeze}>
          <Lock size={24} />
          <span>{user.isFrozen ? 'Unfreeze' : t('freezeAccount')}</span>
        </button>
        <button className="action-btn danger" onClick={() => navigate('/complaint')}>
          <AlertTriangle size={24} />
          <span>{t('reportFraud')}</span>
        </button>
      </div>

      <div className="section-header">
        <h3>{t('recentTransactions')}</h3>
        <button className="see-all">See All</button>
      </div>

      <div className="transactions-list">
        {mockTransactions.map((tx) => (
          <div key={tx.id} className="tx-item">
            <div className={`tx-icon ${tx.type}`}>
              {tx.type === 'credit' ? '↓' : '↑'}
            </div>
            <div className="tx-details">
              <h4>{tx.recipient}</h4>
              <p>{tx.date}</p>
            </div>
            <div className={`tx-amount ${tx.type}`}>
              {tx.type === 'credit' ? '+' : '-'}₹{tx.amount}
            </div>
          </div>
        ))}
      </div>

      <div className="awareness-banner" onClick={() => navigate('/awareness')}>
        <Shield size={24} color="white" />
        <div className="banner-text">
          <h4>Stay Safe Online</h4>
          <p>Watch latest safety tips</p>
        </div>
        <ChevronRight size={24} color="white" />
      </div>

      <style>{`
        .dashboard-container {
          padding-bottom: 20px;
        }
        .welcome-bar {
          background-color: var(--primary-color);
          color: white;
          padding: 20px;
          padding-top: 10px;
          margin: -16px -16px 16px -16px;
          border-bottom-left-radius: 24px;
          border-bottom-right-radius: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .bank-badge {
          background: rgba(255,255,255,0.2);
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 12px;
        }
        .score-card {
          background: white;
          padding: 16px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
          margin-bottom: 20px;
        }
        .score-circle {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          border: 4px solid;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .score-val {
          font-size: 20px;
          font-weight: bold;
          line-height: 1;
        }
        .score-label {
          font-size: 10px;
          color: #888;
        }
        .score-info h4 {
          margin-bottom: 4px;
        }
        .score-info p {
          margin: 0;
          font-size: 12px;
          color: #666;
        }
        .quick-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 24px;
        }
        .action-btn {
          background: white;
          border: none;
          padding: 16px;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
          color: var(--primary-color);
          font-weight: 600;
        }
        .action-btn.danger {
          color: var(--danger);
          background-color: #FFF5F5;
        }
        .action-btn.frozen {
          background-color: #E0E0E0;
          color: #666;
        }
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }
        .see-all {
          background: none;
          border: none;
          color: var(--primary-color);
          font-size: 14px;
        }
        .transactions-list {
          background: white;
          border-radius: 16px;
          padding: 8px;
          margin-bottom: 20px;
        }
        .tx-item {
          display: flex;
          align-items: center;
          padding: 12px;
          border-bottom: 1px solid #f0f0f0;
        }
        .tx-item:last-child {
          border-bottom: none;
        }
        .tx-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 12px;
          font-weight: bold;
        }
        .tx-icon.debit {
          background-color: #FFEBEE;
          color: var(--danger);
        }
        .tx-icon.credit {
          background-color: #E8F5E9;
          color: var(--success);
        }
        .tx-details {
          flex: 1;
        }
        .tx-details h4 {
          font-size: 14px;
          margin-bottom: 4px;
        }
        .tx-details p {
          margin: 0;
          font-size: 12px;
          color: #888;
        }
        .tx-amount {
          font-weight: bold;
        }
        .tx-amount.debit {
          color: var(--danger);
        }
        .tx-amount.credit {
          color: var(--success);
        }
        .awareness-banner {
          background: linear-gradient(90deg, #003366 0%, #00509E 100%);
          color: white;
          padding: 16px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
        }
        .banner-text h4 {
          margin-bottom: 4px;
        }
        .banner-text p {
          margin: 0;
          font-size: 12px;
          opacity: 0.9;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
