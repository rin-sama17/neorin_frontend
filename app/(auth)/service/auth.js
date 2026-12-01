"use client";

import useSWR from "swr";
import axios from "@/lib/axios";
import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

const isVerifiedAdmin = (user) =>
  Boolean(user?.is_admin && user?.mobile_verified_at);

export const useAuth = ({ middleware, redirectIfAuthenticated } = {}) => {
  const router = useRouter();
  const params = useParams();

  const {
    data: user,
    error,
    isLoading,
    mutate,
  } = useSWR("/api/me", async () => {
    try {
      const { data } = await axios.get("/api/me");
      return data;
    } catch (error) {
      if (error.response?.status === 401) return null;
      throw error;
    }
  });

  const csrf = () => axios.get("/sanctum/csrf-cookie");

  const otp = async ({ setErrors, setMessage, setToken, ...props }) => {
    try {
      await csrf();
      setErrors([]);
      const res = await axios.post("/otp", props);
      setMessage(res.data.message);
      setToken(res.data.token);
      await mutate();
    } catch (error) {
      if (error.response?.status !== 422) throw error;
      setErrors(error.response.data.errors);
    }
  };

  const register = async ({ setError, ...props }) => {
    try {
      await csrf();
      setError("");
      await axios.post("/register", props);
      await mutate();
    } catch (error) {
      if (error.response?.status === 422 || error.response?.status === 429) {
        setError(error.response.data.message);
        return;
      }
      throw error;
    }
  };

  const login = async ({ setErrors, setStatus, ...props }) => {
    try {
      await csrf();
      setErrors([]);
      setStatus(null);
      await axios.post("/login", props);
      await mutate();
    } catch (error) {
      if (error.response?.status !== 422) throw error;
      setErrors(error.response.data.errors);
    }
  };

  const forgotPassword = async ({ setErrors, setStatus, email }) => {
    try {
      await csrf();
      setErrors([]);
      setStatus(null);
      const { data } = await axios.post("/forgot-password", { email });
      setStatus(data.status);
    } catch (error) {
      if (error.response?.status !== 422) throw error;
      setErrors(error.response.data.errors);
    }
  };

  const resetPassword = async ({ setErrors, setStatus, ...props }) => {
    try {
      await csrf();
      setErrors([]);
      setStatus(null);
      const { data } = await axios.post("/reset-password", {
        token: params.token,
        ...props,
      });
      router.push("/login?reset=" + btoa(data.status));
    } catch (error) {
      if (error.response?.status !== 422) throw error;
      setErrors(error.response.data.errors);
    }
  };

  const resendEmailVerification = async ({ setStatus }) => {
    const { data } = await axios.post("/email/verification-notification");
    setStatus(data.status);
  };

  const logout = async () => {
    try {
      if (user) await axios.post("/logout");
    } finally {
      await mutate(null, false);
      router.replace("/");
    }
  };
  useEffect(() => {
    if (isLoading) return;

    if (middleware === "guest" && user) {
      router.replace(isVerifiedAdmin(user) ? "/admin" : "/dashboard");
      return;
    }
    if (middleware === "auth" && !user) {
      router.replace("/login");
      return;
    }
    if (middleware === "auth" && error) {
      logout();
    }
  }, [user, error, isLoading, middleware, router]);

  return {
    user,
    isLoading,
    register,
    login,
    forgotPassword,
    resetPassword,
    resendEmailVerification,
    logout,
    otp,
    mutate,
  };
};
