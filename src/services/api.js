import axios from "axios";
import {
  onRequest,
  onRequestError,
  onResponse,
  onResponseError,
} from "./Interceptors";

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:2003/api/v1"
).replace(/\/+$/, "");

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(onRequest, onRequestError);
api.interceptors.response.use(onResponse, (error) =>
  onResponseError(error, api, API_BASE_URL)
);

export default api;
