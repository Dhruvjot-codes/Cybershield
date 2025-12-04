import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Phone, Upload, Send, UserCheck } from 'lucide-react';

const Complaint = () => {
    const { t } = useLanguage();
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="complaint-container success">
                <div className="success-card">
                    <div className="check-icon">✓</div>
                    <h3>{t('fraudReported')}</h3>
                    <p>Reference ID: #CS-2023-8899</p>
                    <p>Our team will contact you shortly.</p>
                    <button className="btn-primary" onClick={() => setSubmitted(false)}>Report Another</button>
                </div>
            </div>
        );
    }

    return (
        <div className="complaint-container">
            <div className="page-header">
                <h2>{t('reportFraud')}</h2>
            </div>

            <div className="support-options">
                <button className="support-btn helpline" onClick={() => window.location.href = 'tel:1930'}>
                    <Phone size={24} />
                    <div>
                        <h4>{t('callHelpline')}</h4>
                        <p>1930 (National Cyber Crime)</p>
                    </div>
                </button>

                <button className="support-btn volunteer" onClick={() => alert("Contacting nearest Cyber Volunteer...")}>
                    <UserCheck size={24} />
                    <div>
                        <h4>Contact Volunteer</h4>
                        <p>Get local help nearby</p>
                    </div>
                </button>
            </div>

            <div className="form-card">
                <h3>File a Complaint</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Incident Type</label>
                        <select className="input-field">
                            <option>Financial Fraud</option>
                            <option>Fake Call/SMS</option>
                            <option>Identity Theft</option>
                            <option>Other</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea className="input-field" rows="4" placeholder="Describe what happened..."></textarea>
                    </div>

                    <div className="form-group">
                        <label>Evidence</label>
                        <div className="upload-box">
                            <Upload size={24} color="#888" />
                            <p>Upload Screenshot</p>
                        </div>
                    </div>

                    <button type="submit" className="btn-primary">
                        <Send size={18} style={{ marginRight: '8px' }} />
                        {t('submit')}
                    </button>
                </form>
            </div>

            <style>{`
        .complaint-container {
          padding-bottom: 20px;
        }
        .complaint-container.success {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .page-header {
          margin-bottom: 20px;
        }
        .page-header h2 {
          color: var(--primary-color);
        }
        .support-options {
          display: grid;
          gap: 12px;
          margin-bottom: 24px;
        }
        .support-btn {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px;
          border: none;
          border-radius: 12px;
          text-align: left;
          background: white;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }
        .support-btn.helpline {
          background-color: #E3F2FD;
          color: #1565C0;
        }
        .support-btn.volunteer {
          background-color: #E8F5E9;
          color: #2E7D32;
        }
        .support-btn h4 {
          margin: 0 0 4px 0;
          font-size: 16px;
        }
        .support-btn p {
          margin: 0;
          font-size: 12px;
          opacity: 0.8;
        }
        .form-card {
          background: white;
          padding: 20px;
          border-radius: 16px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }
        .form-card h3 {
          margin-bottom: 20px;
          color: #333;
        }
        .upload-box {
          border: 2px dashed #ddd;
          border-radius: 8px;
          padding: 24px;
          text-align: center;
          color: #888;
          cursor: pointer;
        }
        .success-card {
          background: white;
          padding: 40px;
          border-radius: 24px;
          text-align: center;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
          max-width: 300px;
        }
        .check-icon {
          width: 60px;
          height: 60px;
          background-color: var(--success);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 32px;
          margin: 0 auto 24px auto;
        }
      `}</style>
        </div>
    );
};

export default Complaint;
