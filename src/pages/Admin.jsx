import React from 'react';
import { mockAlerts } from '../services/mockData';
import { ShieldAlert, User, Phone } from 'lucide-react';

const Admin = () => {
    return (
        <div className="admin-container">
            <div className="admin-header">
                <h2>Admin Dashboard</h2>
                <p>Cyber Cell / Bank View</p>
            </div>

            <div className="stats-row">
                <div className="stat-card">
                    <h3>12</h3>
                    <p>Active Alerts</p>
                </div>
                <div className="stat-card danger">
                    <h3>3</h3>
                    <p>Critical</p>
                </div>
            </div>

            <h3>Recent Fraud Alerts</h3>
            <div className="admin-list">
                {mockAlerts.map((alert) => (
                    <div key={alert.id} className="admin-item">
                        <div className="item-header">
                            <span className={`badge ${alert.severity}`}>{alert.severity.toUpperCase()}</span>
                            <span className="date">{alert.date}</span>
                        </div>
                        <h4>{alert.title}</h4>
                        <p>{alert.message}</p>
                        <div className="user-info">
                            <User size={14} />
                            <span>Ramesh Kumar (9876543210)</span>
                        </div>
                        <div className="admin-actions">
                            <button className="escalate-btn">Escalate to Cyber Cell</button>
                            <button className="contact-btn"><Phone size={14} /> Call User</button>
                        </div>
                    </div>
                ))}
            </div>

            <style>{`
        .admin-container {
          padding: 20px;
          padding-bottom: 80px;
        }
        .admin-header {
          background-color: #263238;
          color: white;
          padding: 20px;
          margin: -20px -20px 20px -20px;
        }
        .stats-row {
          display: flex;
          gap: 16px;
          margin-bottom: 24px;
        }
        .stat-card {
          flex: 1;
          background: white;
          padding: 16px;
          border-radius: 12px;
          text-align: center;
          box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        }
        .stat-card.danger h3 {
          color: var(--danger);
        }
        .stat-card h3 {
          font-size: 24px;
          margin: 0;
          color: var(--primary-color);
        }
        .stat-card p {
          margin: 4px 0 0 0;
          font-size: 12px;
          color: #666;
        }
        .admin-item {
          background: white;
          padding: 16px;
          border-radius: 12px;
          margin-bottom: 16px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        }
        .item-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
        }
        .badge {
          font-size: 10px;
          padding: 2px 6px;
          border-radius: 4px;
          font-weight: bold;
        }
        .badge.high { background: #FFEBEE; color: #C62828; }
        .badge.medium { background: #FFF3E0; color: #E65100; }
        .user-info {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: #666;
          margin: 8px 0 12px 0;
          background: #f5f5f5;
          padding: 8px;
          border-radius: 6px;
        }
        .admin-actions {
          display: flex;
          gap: 8px;
        }
        .admin-actions button {
          flex: 1;
          padding: 8px;
          border: none;
          border-radius: 6px;
          font-size: 12px;
          cursor: pointer;
        }
        .escalate-btn {
          background-color: var(--primary-color);
          color: white;
        }
        .contact-btn {
          background-color: white;
          border: 1px solid #ddd !important;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
        }
      `}</style>
        </div>
    );
};

export default Admin;
