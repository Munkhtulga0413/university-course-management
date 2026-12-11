"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

const UserContext = createContext(null);
const EVENT = "user-change";

// localStorage өөрчлөгдөхөд React-д мэдэгдэх
const subscribe = (cb) => {
  window.addEventListener("storage", cb); // өөр tab-д өөрчлөгдөхөд
  window.addEventListener(EVENT, cb);     // энэ tab-д өөрчлөгдөхөд
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
};
const getSnapshot = () => localStorage.getItem("user");
const getServerSnapshot = () => null;

export function UserProvider({ children }) {
  const userJson = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const user = useMemo(() => (userJson ? JSON.parse(userJson) : null), [userJson]);

  // setUser(user, token) — нэвтрэх
  // setUser(null)        — гарах
  const setUser = useCallback((newUser, token) => {
    if (newUser) {
      localStorage.setItem("user", JSON.stringify(newUser));
      if (token) localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  const value = useMemo(() => ({ user, setUser }), [user, setUser]);

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used inside UserProvider");
  }
  return context;
}