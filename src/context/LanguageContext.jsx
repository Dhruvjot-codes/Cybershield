import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    welcome: "Welcome to CyberShield",
    selectLanguage: "Select Language",
    register: "Register",
    login: "Login",
    dashboard: "Dashboard",
    freezeAccount: "Freeze Account",
    reportFraud: "Report Fraud",
    safetyScore: "Safety Score",
    recentTransactions: "Recent Transactions",
    alerts: "Alerts",
    home: "Home",
    profile: "Profile",
    scan: "Scan",
    help: "Help",
    enterPin: "Enter PIN",
    submit: "Submit",
    aadhaar: "Aadhaar Number",
    phone: "Phone Number",
    name: "Full Name",
    address: "Address",
    bank: "Select Bank",
    getStarted: "Get Started",
    secureLogin: "Secure Login",
    biometric: "Biometric Login",
    otpLogin: "Login with OTP",
    accountFrozen: "Account Frozen Successfully",
    fraudReported: "Fraud Reported Successfully",
    alertTitle: "Suspicious Activity Detected!",
    alertMessage: "A transaction of ₹50,000 was attempted from an unknown device.",
    callHelpline: "Call Helpline",
    ignore: "Ignore",
    cyberAwareness: "Cyber Awareness",
    videos: "Videos",
    posters: "Posters",
    quiz: "Safety Quiz",
  },
  hi: {
    welcome: "साइबरशील्ड में आपका स्वागत है",
    selectLanguage: "भाषा चुनें",
    register: "पंजीकरण करें",
    login: "लॉग इन करें",
    dashboard: "डैशबोर्ड",
    freezeAccount: "खाता फ्रीज करें",
    reportFraud: "धोखाधड़ी की रिपोर्ट करें",
    safetyScore: "सुरक्षा स्कोर",
    recentTransactions: "हाल के लेनदेन",
    alerts: "चेतावनी",
    home: "होम",
    profile: "प्रोफाइल",
    scan: "स्कैन",
    help: "मदद",
    enterPin: "पिन दर्ज करें",
    submit: "जमा करें",
    aadhaar: "आधार नंबर",
    phone: "फ़ोन नंबर",
    name: "पूरा नाम",
    address: "पता",
    bank: "बैंक चुनें",
    getStarted: "शुरू करें",
    secureLogin: "सुरक्षित लॉगिन",
    biometric: "बायोमेट्रिक लॉगिन",
    otpLogin: "ओटीपी के साथ लॉगिन करें",
    accountFrozen: "खाता सफलतापूर्वक फ्रीज किया गया",
    fraudReported: "धोखाधड़ी की सफलतापूर्वक रिपोर्ट की गई",
    alertTitle: "संदिग्ध गतिविधि का पता चला!",
    alertMessage: "अज्ञात डिवाइस से ₹50,000 का लेनदेन करने का प्रयास किया गया था।",
    callHelpline: "हेल्पलाइन पर कॉल करें",
    ignore: "अनदेखा करें",
    cyberAwareness: "साइबर जागरूकता",
    videos: "वीडियो",
    posters: "पोस्टर",
    quiz: "सुरक्षा प्रश्नोत्तरी",
  },
  or: {
    welcome: "ସାଇବର ସିଲ୍ଡକୁ ସ୍ୱାଗତ",
    selectLanguage: "ଭାଷା ଚୟନ କରନ୍ତୁ",
    register: "ପଞ୍ଜିକରଣ କରନ୍ତୁ",
    login: "ଲଗ୍ ଇନ୍ କରନ୍ତୁ",
    dashboard: "ଡ୍ୟାସବୋର୍ଡ",
    freezeAccount: "ଆକାଉଣ୍ଟ୍ ଫ୍ରିଜ୍ କରନ୍ତୁ",
    reportFraud: "ଠକେଇ ରିପୋର୍ଟ କରନ୍ତୁ",
    safetyScore: "ସୁରକ୍ଷା ସ୍କୋର",
    recentTransactions: "ସାମ୍ପ୍ରତିକ କାରବାର",
    alerts: "ସତର୍କ ସୂଚନା",
    home: "ମୂଳ ପୃଷ୍ଠା",
    profile: "ପ୍ରୋଫାଇଲ୍",
    scan: "ସ୍କାନ୍",
    help: "ସାହାଯ୍ୟ",
    enterPin: "ପିନ୍ ଦିଅନ୍ତୁ",
    submit: "ଦାଖଲ କରନ୍ତୁ",
    aadhaar: "ଆଧାର ନମ୍ବର",
    phone: "ଫୋନ୍ ନମ୍ବର",
    name: "ପୂରା ନାମ",
    address: "ଠିକଣା",
    bank: "ବ୍ୟାଙ୍କ ଚୟନ କରନ୍ତୁ",
    getStarted: "ଆରମ୍ଭ କରନ୍ତୁ",
    secureLogin: "ସୁରକ୍ଷିତ ଲଗ୍ ଇନ୍",
    biometric: "ବାୟୋମେଟ୍ରିକ୍ ଲଗ୍ ଇନ୍",
    otpLogin: "OTP ସହିତ ଲଗ୍ ଇନ୍ କରନ୍ତୁ",
    accountFrozen: "ଆକାଉଣ୍ଟ୍ ସଫଳତାର ସହ ଫ୍ରିଜ୍ ହୋଇଛି",
    fraudReported: "ଠକେଇ ସଫଳତାର ସହ ରିପୋର୍ଟ କରାଯାଇଛି",
    alertTitle: "ସନ୍ଦେହଜନକ କାର୍ଯ୍ୟକଳାପ ଚିହ୍ନଟ ହୋଇଛି!",
    alertMessage: "ଏକ ଅଜ୍ଞାତ ଡିଭାଇସରୁ ₹୫୦,୦୦୦ ର କାରବାର କରିବାକୁ ଚେଷ୍ଟା କରାଯାଇଥିଲା |",
    callHelpline: "ହେଲ୍ପଲାଇନ୍ କୁ କଲ୍ କରନ୍ତୁ",
    ignore: "ଅଣଦେଖା କରନ୍ତୁ",
    cyberAwareness: "ସାଇବର ସଚେତନତା",
    videos: "ଭିଡିଓ",
    posters: "ପୋଷ୍ଟର",
    quiz: "ସୁରକ୍ଷା କୁଇଜ୍",
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('or'); // Default to Odia

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
