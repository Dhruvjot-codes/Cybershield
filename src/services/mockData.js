export const mockUser = {
    name: "Ramesh Kumar",
    aadhaar: "XXXX-XXXX-1234",
    phone: "9876543210",
    address: "Village Rampur, Dist. Khurda, Odisha",
    bank: "State Bank of India",
    safetyScore: 85,
    isFrozen: false,
};

export const mockTransactions = [
    { id: 1, date: "2023-10-25", amount: 500, type: "debit", recipient: "Local Grocery", status: "success" },
    { id: 2, date: "2023-10-24", amount: 2000, type: "credit", recipient: "Govt Subsidy", status: "success" },
    { id: 3, date: "2023-10-22", amount: 15000, type: "debit", recipient: "Unknown", status: "suspicious" },
    { id: 4, date: "2023-10-20", amount: 100, type: "debit", recipient: "Mobile Recharge", status: "success" },
];

export const mockAlerts = [
    { id: 1, title: "Suspicious Login", message: "Login attempt from New Delhi", severity: "high", date: "2023-10-26" },
    { id: 2, title: "Large Transaction", message: "₹15,000 debit detected", severity: "medium", date: "2023-10-22" },
];

export const awarenessContent = [
    { id: 1, type: "video", title: "How to spot a fake call", thumbnail: "https://via.placeholder.com/150" },
    { id: 2, type: "poster", title: "Never share OTP", thumbnail: "https://via.placeholder.com/150" },
];
