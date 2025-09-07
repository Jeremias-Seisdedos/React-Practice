/* eslint-disable react-refresh/only-export-components */
import { createContext, useState } from "react";
import React from "react";

interface DarkModeContextType {
  darkMode: boolean;
  toggleDarkMode: () => void;
}
interface ProviderProps {
  children: React.ReactNode;
}

export const DarkModeContext = createContext<DarkModeContextType>({
  darkMode: false,
  toggleDarkMode: () => {},
});

export const DarkModeProvider = ({ children }: ProviderProps) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode((prevMode) => !prevMode);
  };

  return (
    <DarkModeContext.Provider value={{ darkMode: isDarkMode, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
};
