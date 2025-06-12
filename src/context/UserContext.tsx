import React, { createContext, useContext, useState } from 'react';

interface UserContextType {
  name: string;
  setName: (name: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within a UserProvider");
  return context;
};

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [name, setName] = useState(() => {
    return sessionStorage.getItem('username') || '';
  });

  const handleSetName = (newName: string) => {
    setName(newName);
    sessionStorage.setItem('username', newName);
  };

  return (
    <UserContext.Provider value={{ name, setName: handleSetName }}>
      {children}
    </UserContext.Provider>
  );
};
