import { createContext, useContext, useState, ReactNode } from "react";
import { MockUser, UserRole, mockUsers } from "@/data/mock";

// TODO: connect to backend (Supabase) - replace with real auth

interface AuthContextType {
  user: MockUser | null;
  login: (role: UserRole) => void;
  loginAsAdmin: () => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null);

  const login = (role: UserRole) => {
    // TODO: connect to backend (Supabase)
    const found = mockUsers.find((u) => u.role === role);
    if (found) setUser(found);
  };

  const loginAsAdmin = () => {
    // TODO: connect to backend - admin auth should be more secure
    const admin = mockUsers.find((u) => u.role === "admin");
    if (admin) setUser(admin);
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, loginAsAdmin, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
