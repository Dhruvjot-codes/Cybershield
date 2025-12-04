import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Shield } from 'lucide-react';

const Register = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        aadhaar: '',
        phone: '',
        name: '',
        address: '',
        bank: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSendOtp = () => {
        if (formData.aadhaar && formData.phone) {
            setStep(2);
        } else {
            alert("Please fill Aadhaar and Phone");
        }
    };

    const handleVerifyOtp = () => {
        setStep(3);
    };

    const handleComplete = () => {
        navigate('/login');
    };

    return (
        <div className="register-container">
            <div className="header-section">
                <Shield size={40} color="var(--primary-color)" />
                <h2>{t('register')}</h2>
            </div>

            <div className="form-card">
                {step === 1 && (
                    <>
                        <div className="form-group">
                            <label>{t('aadhaar')}</label>
                            <input
                                type="text"
                                name="aadhaar"
                                className="input-field"
                                placeholder="XXXX-XXXX-XXXX"
                                value={formData.aadhaar}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>{t('phone')}</label>
                            <input
                                type="tel"
                                name="phone"
                                className="input-field"
                                placeholder="9876543210"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>
                        <button className="btn-primary" onClick={handleSendOtp}>
                            Send OTP
                        </button>
                    </>
                )}

                {step === 2 && (
                    <>
                        <p style={{ textAlign: 'center', marginBottom: '16px' }}>Enter OTP sent to {formData.phone}</p>
                        <input type="text" className="input-field" placeholder="123456" style={{ textAlign: 'center', letterSpacing: '4px' }} />
                        <button className="btn-primary" onClick={handleVerifyOtp}>
                            Verify OTP
                        </button>
                    </>
                )}

                {step === 3 && (
                    <>
                        <div className="form-group">
                            <label>{t('name')}</label>
                            <input
                                type="text"
                                name="name"
                                className="input-field"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>{t('address')}</label>
                            <input
                                type="text"
                                name="address"
                                className="input-field"
                                value={formData.address}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>{t('bank')}</label>
                            <select
                                name="bank"
                                className="input-field"
                                value={formData.bank}
                                onChange={handleChange}
                            >
                                <option value="">Select Bank</option>
                                <option value="sbi">State Bank of India</option>
                                <option value="pnb">Punjab National Bank</option>
                                <option value="hdfc">HDFC Bank</option>
                            </select>
                        </div>
                        <button className="btn-primary" onClick={handleComplete}>
                            {t('submit')}
                        </button>
                    </>
                )}
            </div>

            <style>{`
        .register-container {
          padding: 24px;
          min-height: 100vh;
          background-color: #F5F7FA;
        }
        .header-section {
          text-align: center;
          margin-bottom: 32px;
          margin-top: 24px;
        }
        .header-section h2 {
          color: var(--primary-color);
          margin-top: 8px;
        }
        .form-card {
          background: white;
          padding: 24px;
          border-radius: 16px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }
        .form-group {
          margin-bottom: 16px;
        }
        .form-group label {
          display: block;
          margin-bottom: 8px;
          color: #555;
          font-size: 14px;
          font-weight: 500;
        }
      `}</style>
        </div>
    );
};

export default Register;
