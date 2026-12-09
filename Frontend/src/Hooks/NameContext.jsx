
import React, { createContext } from 'react';

const NameContext = createContext();

export const ContextProvider = ({ children }) => {
    const data = { name: "kani" };

    return (
        <NameContext.Provider value={data}>
            {children}
        </NameContext.Provider>
    );
};

export default NameContext;
