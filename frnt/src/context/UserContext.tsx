// context/UserContext.tsx
import { createContext, useState, useContext } from "react";
import type { ReactNode } from "react"; 

interface UserContextType {
  email: string | null;
  gender: string | null;
  preference: string | null;
  codeName: string | null;
  theme: "light" | "dark";
  setUser: (email: string, gender: string, preference: string, codeName: string) => void;
  toggleTheme: () => void;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [email, setEmail] = useState<string | null>(null);
  const [gender, setGender] = useState<string | null>(null);
  const [preference, setPreference] = useState<string | null>(null);
  const [codeName, setCodeName] = useState<string | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const setUser = (email: string, gender: string, preference: string, codeName: string) => {
    setEmail(email);
    setGender(gender);
    setPreference(preference);
    setCodeName(codeName);
  };

  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));
  const logout = () => {
    setEmail(null);
    setGender(null);
    setPreference(null);
    setCodeName(null);
  };

  return (
    <UserContext.Provider value={{ email, gender, preference, codeName, theme, setUser, toggleTheme, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within a UserProvider");
  return context;
};
