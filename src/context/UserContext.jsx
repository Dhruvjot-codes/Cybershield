import React, { createContext, useState, useContext } from 'react';
import { mockUser } from '../services/mockData';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(mockUser);

    const toggleFreeze = () => {
        setUser(prev => ({ ...prev, isFrozen: !prev.isFrozen }));
    };

    return (
        <UserContext.Provider value={{ user, toggleFreeze }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);
