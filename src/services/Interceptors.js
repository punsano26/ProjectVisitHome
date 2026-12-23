import axios from "axios";
import { getAccessToken, setAccessToken, clearAccessToken } from "../utils/Auth";

export function normalizeApiError(error) {
  const status = error?.response?.status ?? null;
  const data = error?.response?.data;
  const message =
    (typeof data === "object" && data !== null
      ? data.error || data.message
      : null) ||
    error?.message ||
    "เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง";

  return {
    status,
    message,
    raw: error,
  };
}

export function onRequest(config) {
  config.headers = config.headers ?? {};
  if (!config.headers.Authorization) {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
}

export function onRequestError(error) {
  return Promise.reject(normalizeApiError(error));
}

export function onResponse(response) {
  return response;
}

let refreshPromise = null;
let onRefreshSuccessCallback = null;
let onAuthFailureCallback = null;

export function setOnRefreshSuccess(cb) {
  onRefreshSuccessCallback = cb;
}

export function setOnAuthFailure(cb) {
  onAuthFailureCallback = cb;
}

export function refreshSession(baseURL) {
  const url = `${baseURL.replace(/\/+$/, "")}/auth/refresh`;

  if (!refreshPromise) {
    refreshPromise = axios
      .post(
        url,
        {},
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      )
      .then((response) => {
        const payload = response.data;
        const newToken = payload?.data?.access_token;
        if (newToken) {
          setAccessToken(newToken);
        }
        onRefreshSuccessCallback?.(payload?.data ?? null);
        return payload;
      })
      .catch((err) => {
        clearAccessToken();
        onAuthFailureCallback?.();
        throw normalizeApiError(err);
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

const EXCLUDED_AUTH_PATHS = [
  "/auth/google",
  "/auth/refresh",
  "/auth/login",
  "/auth/register",
];

export function onResponseError(error, instance, baseURL) {
  const config = error?.config;
  const reqUrl = config?.url || "";
  const isExcludedAuthRoute = EXCLUDED_AUTH_PATHS.some((path) =>
    reqUrl.includes(path)
  );
  const shouldRefresh =
    typeof window !== "undefined" &&
    instance &&
    config &&
    !config._retry &&
    error?.response?.status === 401 &&
    !isExcludedAuthRoute;

  if (shouldRefresh) {
    config._retry = true;
    return refreshSession(baseURL)
      .then(() => {
        const token = getAccessToken();
        if (token) {
          config.headers = config.headers ?? {};
          config.headers.Authorization = `Bearer ${token}`;
        }
        return instance(config);
      })
      .catch(() => Promise.reject(normalizeApiError(error)));
  }

  return Promise.reject(normalizeApiError(error));
}
