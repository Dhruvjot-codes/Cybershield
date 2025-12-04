import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Lock, Fingerprint, Smartphone, ShieldCheck } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const [pin, setPin] = useState('');

    const handlePinChange = (val) => {
        if (pin.length < 4) {
            setPin(pin + val);
            if (pin.length + 1 === 4) {
                setTimeout(() => navigate('/dashboard'), 500);
            }
        }
    };

    const handleBackspace = () => {
        setPin(pin.slice(0, -1));
    };

    return (
        <div className="login-container">
            <div className="header-section">
                <ShieldCheck size={60} color="var(--primary-color)" />
                <h2>{t('secureLogin')}</h2>
                <p>Enter your 4-digit PIN</p>
            </div>

            <div className="pin-display">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className={`pin-dot ${i < pin.length ? 'filled' : ''}`}></div>
                ))}
            </div>

            <div className="keypad">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                    <button key={num} className="key" onClick={() => handlePinChange(num.toString())}>
                        {num}
                    </button>
                ))}
                <button className="key action" onClick={() => alert("Biometric Login Simulated")}>
                    <Fingerprint size={24} />
                </button>
                <button className="key" onClick={() => handlePinChange('0')}>0</button>
                <button className="key action" onClick={handleBackspace}>⌫</button>
            </div>

            <div className="login-options">
                <button className="option-btn" onClick={() => alert("OTP Login Simulated")}>
                    <Smartphone size={20} />
                    {t('otpLogin')}
                </button>
            </div>

            <style>{`
        .login-container {
          padding: 24px;
          min-height: 100vh;
          background-color: #F5F7FA;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .header-section {
          margin-top: 40px;
          text-align: center;
          margin-bottom: 40px;
        }
        .header-section h2 {
          color: var(--primary-color);
          margin-top: 16px;
        }
        .pin-display {
          display: flex;
          gap: 16px;
          margin-bottom: 40px;
        }
        .pin-dot {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          border: 2px solid var(--primary-color);
          transition: background-color 0.2s;
        }
        .pin-dot.filled {
          background-color: var(--primary-color);
        }
        .keypad {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          width: 100%;
          max-width: 300px;
        }
        .key {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          border: none;
          background-color: white;
          font-size: 24px;
          font-weight: 600;
          color: var(--primary-color);
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .key:active {
          background-color: #f0f0f0;
          transform: scale(0.95);
        }
        .key.action {
          background-color: transparent;
          box-shadow: none;
          color: #666;
        }
        .login-options {
          margin-top: 40px;
          width: 100%;
          display: flex;
          justify-content: center;
        }
        .option-btn {
          background: none;
          border: 1px solid var(--primary-color);
          color: var(--primary-color);
          padding: 12px 24px;
          border-radius: 24px;
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 500;
        }
      `}</style>
        </div>
    );
};

export default Login;
