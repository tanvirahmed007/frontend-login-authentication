// frontend/hooks/useAuth.ts
"use client";

import { useState, useEffect } from "react";

type UserShape = any; // keep loose to match your current code

export function useAuth() {
  // initialize from localStorage (safely)
  const [user, setUser] = useState<UserShape | null>(() => {
    try {
      if (typeof window === "undefined") return null;
      const raw = localStorage.getItem("user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState<string | null>(() => {
    try {
      if (typeof window === "undefined") return null;
      return localStorage.getItem("token");
    } catch {
      return null;
    }
  });

  // loading indicates we have finished the initial hydration/read-from-storage
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // ensure loading toggles to false after hydration
    setLoading(false);
  }, []);

  const loginUser = (newToken: string, newUser: UserShape) => {
    try {
      localStorage.setItem("token", newToken);
      localStorage.setItem("user", JSON.stringify(newUser));
    } catch (e) {
      // ignore storage errors
    }
    setToken(newToken);
    setUser(newUser);
  };

  const logout = () => {
    try {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    } catch {}
    setToken(null);
    setUser(null);
  };

  const getToken = () => token;
  const getUser = () => user;

  return {
    user,
    token,
    loading,
    isAuthenticated: !!token && !!user,
    loginUser,
    logout,
    getToken,
    getUser,
  };
}
