"use client";

import { useState, useEffect, useCallback, createContext } from "react";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import app from "configs/firebase.config";
import AuthService from "services/provider/auth.service";
import {
  getAccessToken,
  setAccessToken,
  clearAccessToken,
} from "utils/Auth";
import {
  setOnRefreshSuccess,
  setOnAuthFailure,
} from "services/Interceptors";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authError, setAuthError] = useState(null);

  const clearAuthError = useCallback(() => {
    setAuthError(null);
  }, []);

  const refreshProfile = useCallback(async () => {
    const meRes = await AuthService.getMe();
    const profile = meRes?.data ?? null;
    setUser(profile);
    return profile;
  }, []);

  useEffect(() => {
    let isMounted = true;

    setOnRefreshSuccess((data) => {
      if (isMounted && data?.user) {
        setUser(data.user);
      }
    });

    setOnAuthFailure(() => {
      if (isMounted) {
        setUser(null);
      }
    });

    const restoreSession = async () => {
      try {
        const refreshRes = await AuthService.refreshToken();
        const accessToken = refreshRes?.data?.access_token;
        if (!accessToken) {
          if (isMounted) {
            setUser(null);
          }
          return;
        }
        setAccessToken(accessToken);
        try {
          const meRes = await AuthService.getMe();
          if (isMounted) {
            setUser(meRes?.data ?? refreshRes?.data?.user ?? null);
          }
        } catch {
          if (isMounted) {
            setUser(refreshRes?.data?.user ?? null);
          }
        }
      } catch {
        clearAccessToken();
        if (isMounted) {
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    restoreSession();

    return () => {
      isMounted = false;
      setOnRefreshSuccess(null);
      setOnAuthFailure(null);
    };
  }, []);

  const GoogleLogin = useCallback(async () => {
    if (!process.env.NEXT_PUBLIC_APIKEY) {
      setAuthError(
        "ยังไม่ได้ตั้งค่า Firebase Web Config (NEXT_PUBLIC_APIKEY) กรุณาตรวจสอบไฟล์ .env"
      );
      return;
    }

    setAuthError(null);
    setIsLoggingIn(true);

    const auth = getAuth(app);
    const provider = new GoogleAuthProvider();
    provider.addScope("email");
    provider.addScope("profile");
    provider.setCustomParameters({ prompt: "select_account" });

    try {
      const result = await signInWithPopup(auth, provider);
      const idToken = await result.user.getIdToken();
      const authRes = await AuthService.googleLogin(idToken);
      const accessToken = authRes?.data?.access_token;
      if (!accessToken) {
        throw new Error("ไม่ได้รับ Access Token จากเซิร์ฟเวอร์");
      }

      setAccessToken(accessToken);

      try {
        const meRes = await AuthService.getMe();
        setUser(meRes?.data ?? authRes?.data?.user ?? null);
      } catch {
        setUser(authRes?.data?.user ?? null);
      }
    } catch (error) {
      await signOut(auth).catch(() => {});
      clearAccessToken();
      setUser(null);

      if (
        error?.code !== "auth/popup-closed-by-user" &&
        error?.code !== "auth/cancelled-popup-request"
      ) {
        setAuthError(
          error?.message ||
            "เข้าสู่ระบบด้วย Google ไม่สำเร็จ กรุณาลองใหม่อีกครั้ง"
        );
      }
    } finally {
      setIsLoggingIn(false);
    }
  }, []);

  const register = useCallback(async ({ email, password, name }) => {
    setAuthError(null);
    try {
      return await AuthService.register({ email, password, name });
    } catch (error) {
      setAuthError(
        error?.message || "สมัครสมาชิกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง"
      );
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    setIsLoggingIn(true);
    try {
      if (getAccessToken()) {
        await AuthService.logout();
      }
    } catch {
    } finally {
      clearAccessToken();
      setUser(null);
      setAuthError(null);
      const auth = getAuth(app);
      await signOut(auth).catch(() => {});
      setIsLoggingIn(false);
    }
  }, []);

  const authInfo = {
    user,
    isLoading,
    isLoggingIn,
    authError,
    clearAuthError,
    GoogleLogin,
    register,
    logout,
    refreshProfile,
  };

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
