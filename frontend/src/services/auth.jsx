import React, { createContext, useContext, useMemo, useState, useEffect } from "react";
import api from "./api.js";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";

const Ctx = createContext();

// ✅ Your Firebase config (keep your own keys)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};

const app = initializeApp(firebaseConfig);
const firebaseAuth = getAuth(app);
const provider = new GoogleAuthProvider();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  // ✅ Always verify user when the app loads
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      api
        .get("/me", { headers: { Authorization: "Bearer " + token } })
        .then((data) => {
          localStorage.setItem("user", JSON.stringify(data));
          setUser(data);
        })
        .catch(() => {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setUser(null);
        });
    }
  }, []);

  // ✅ Email Login
  async function login(email, password) {
    const res = await api.post("/auth/login", { email, password });
    localStorage.setItem("token", res.token);
    localStorage.setItem("user", JSON.stringify(res.user)); // overwrite old user
    setUser(res.user); // update React state
  }

  // ✅ Register
  async function register(name, email, password) {
    const res = await api.post("/auth/register", { name, email, password });
    localStorage.setItem("token", res.token);
    localStorage.setItem("user", JSON.stringify(res.user));
    setUser(res.user);
  }

  // ✅ Google Login
  async function loginWithGoogle() {
    try {
      const result = await signInWithPopup(firebaseAuth, provider);
      const userInfo = result.user;

      const googleUser = {
        name: userInfo.displayName,
        email: userInfo.email,
        avatar: userInfo.photoURL,
        uid: userInfo.uid,
      };

      localStorage.setItem("user", JSON.stringify(googleUser));
      setUser(googleUser);
      return googleUser;
    } catch (err) {
      console.error("Google Sign-In Error:", err);
      throw new Error("Google login failed");
    }
  }

  // ✅ Logout
  async function logout() {
    try {
      await signOut(firebaseAuth);
    } catch {}
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }

  // ✅ Ensure Auth
  async function ensureAuth() {
    if (user) return true;
    alert("Please sign in to continue.");
    return false;
  }

  const value = useMemo(
    () => ({ user, login, register, loginWithGoogle, logout, ensureAuth }),
    [user]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  return useContext(Ctx);
}
