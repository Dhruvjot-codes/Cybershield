import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Welcome = () => {
    const navigate = useNavigate();
    const { setLanguage, t } = useLanguage();

    const handleLanguageSelect = (lang) => {
        setLanguage(lang);
        navigate('/register');
    };

    return (
        <div className="welcome-container">
            <div className="logo-section">
                <ShieldCheck size={80} color="#003366" />
                <h1>CyberShield</h1>
                <p>Rural Banking Safety App</p>
            </div>

            <div className="language-section">
                <h3>Select Language / ଭାଷା ଚୟନ କରନ୍ତୁ / भाषा चुनें</h3>

                <button className="lang-card" onClick={() => handleLanguageSelect('or')}>
                    <span className="lang-native">ଓଡ଼ିଆ</span>
                    <span className="lang-en">Odia</span>
                </button>

                <button className="lang-card" onClick={() => handleLanguageSelect('hi')}>
                    <span className="lang-native">हिंदी</span>
                    <span className="lang-en">Hindi</span>
                </button>

                <button className="lang-card" onClick={() => handleLanguageSelect('en')}>
                    <span className="lang-native">English</span>
                    <span className="lang-en">English</span>
                </button>
            </div>

            <style>{`
        .welcome-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100vh;
          padding: 24px;
          background: linear-gradient(135deg, #F5F7FA 0%, #E3F2FD 100%);
          text-align: center;
        }
        .logo-section {
          margin-bottom: 48px;
        }
        .logo-section h1 {
          color: var(--primary-color);
          margin-top: 16px;
          font-size: 32px;
        }
        .logo-section p {
          color: #666;
          font-size: 16px;
        }
        .language-section {
          width: 100%;
          max-width: 320px;
        }
        .language-section h3 {
          margin-bottom: 24px;
          font-size: 14px;
          color: #555;
          font-weight: normal;
        }
        .lang-card {
          background: white;
          border: 1px solid #eee;
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          box-shadow: 0 2px 4px rgba(0,0,0,0.05);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .lang-card:active {
          transform: scale(0.98);
          background-color: #f0f9ff;
          border-color: var(--primary-color);
        }
        .lang-native {
          font-size: 18px;
          font-weight: bold;
          color: var(--primary-color);
        }
        .lang-en {
          color: #888;
          font-size: 14px;
        }
      `}</style>
        </div>
    );
};

export default Welcome;
