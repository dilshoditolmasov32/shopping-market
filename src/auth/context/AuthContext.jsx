import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // localStorage-ga user saqlaymiz (oddiy demo uchun)
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  const login = async (credentials) => {
    // Bu yerga haqiqiy API chaqiruvini qo'ying.
    setLoading(true);
    try {
      // demo hacks: API o'rniga delay va fake user
      await new Promise((res) => setTimeout(res, 500));
      const fakeUser = { name: "Demo User", token: "abc123" };
      setUser(fakeUser);
      return fakeUser;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}