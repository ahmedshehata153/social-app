import { createContext, useEffect, useState } from "react";

export const DarkModeContext = createContext();

export default function DarkModeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    if (localStorage.getItem("dark")) {
      if (JSON.parse(localStorage.getItem("dark")) === false) {
        setIsDark(false);
      } else {
        setIsDark(true);
      }
    }
  }, []);
  return (
    <DarkModeContext.Provider value={{ isDark, setIsDark }}>
      {children}
    </DarkModeContext.Provider>
  );
}
