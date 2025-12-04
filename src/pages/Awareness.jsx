import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { awarenessContent } from '../services/mockData';
import { PlayCircle, Image, HelpCircle, CheckCircle } from 'lucide-react';

const Awareness = () => {
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState('videos');

    return (
        <div className="awareness-container">
            <div className="page-header">
                <h2>{t('cyberAwareness')}</h2>
            </div>

            <div className="tabs">
                <button
                    className={`tab ${activeTab === 'videos' ? 'active' : ''}`}
                    onClick={() => setActiveTab('videos')}
                >
                    {t('videos')}
                </button>
                <button
                    className={`tab ${activeTab === 'posters' ? 'active' : ''}`}
                    onClick={() => setActiveTab('posters')}
                >
                    {t('posters')}
                </button>
                <button
                    className={`tab ${activeTab === 'quiz' ? 'active' : ''}`}
                    onClick={() => setActiveTab('quiz')}
                >
                    {t('quiz')}
                </button>
            </div>

            <div className="content-area">
                {activeTab === 'videos' && (
                    <div className="grid">
                        {awarenessContent.filter(c => c.type === 'video').map(item => (
                            <div key={item.id} className="media-card">
                                <div className="thumbnail video">
                                    <PlayCircle size={40} color="white" />
                                </div>
                                <h4>{item.title}</h4>
                            </div>
                        ))}
                        {/* Hardcoded extras for demo */}
                        <div className="media-card">
                            <div className="thumbnail video" style={{ background: '#000' }}>
                                <PlayCircle size={40} color="white" />
                            </div>
                            <h4>UPI Fraud Safety</h4>
                        </div>
                    </div>
                )}

                {activeTab === 'posters' && (
                    <div className="grid">
                        {awarenessContent.filter(c => c.type === 'poster').map(item => (
                            <div key={item.id} className="media-card">
                                <div className="thumbnail poster">
                                    <Image size={40} color="white" />
                                </div>
                                <h4>{item.title}</h4>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'quiz' && (
                    <div className="quiz-card">
                        <div className="quiz-question">
                            <HelpCircle size={24} color="var(--primary-color)" />
                            <h3>Should you share your OTP with bank officials?</h3>
                        </div>
                        <div className="quiz-options">
                            <button className="option incorrect" onClick={() => alert("Incorrect! Never share OTP.")}>Yes, if they ask</button>
                            <button className="option correct" onClick={() => alert("Correct! OTP is private.")}>No, Never</button>
                        </div>
                    </div>
                )}
            </div>

            <style>{`
        .awareness-container {
          padding-bottom: 20px;
        }
        .page-header {
          margin-bottom: 20px;
        }
        .page-header h2 {
          color: var(--primary-color);
        }
        .tabs {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
          overflow-x: auto;
          padding-bottom: 4px;
        }
        .tab {
          background: white;
          border: 1px solid #eee;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 14px;
          white-space: nowrap;
          color: #666;
        }
        .tab.active {
          background-color: var(--primary-color);
          color: white;
          border-color: var(--primary-color);
        }
        .grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        .media-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }
        .thumbnail {
          height: 100px;
          background-color: #333;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .thumbnail.poster {
          background-color: var(--secondary-color);
        }
        .media-card h4 {
          padding: 12px;
          font-size: 14px;
          margin: 0;
        }
        .quiz-card {
          background: white;
          padding: 24px;
          border-radius: 16px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
          text-align: center;
        }
        .quiz-question {
          margin-bottom: 24px;
        }
        .quiz-question h3 {
          margin-top: 12px;
          font-size: 18px;
        }
        .quiz-options {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .option {
          padding: 16px;
          border-radius: 8px;
          border: 1px solid #eee;
          background: white;
          font-weight: 600;
        }
        .option:active {
          background-color: #f0f0f0;
        }
      `}</style>
        </div>
    );
};

export default Awareness;
