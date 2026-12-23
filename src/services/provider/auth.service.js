import api, { API_BASE_URL } from "../api";
import { refreshSession } from "../Interceptors";

const googleLogin = async (idToken) => {
  const res = await api.post("/auth/google", { id_token: idToken });
  return res.data;
};

const register = async ({ email, password, name }) => {
  const res = await api.post("/auth/register", { email, password, name });
  return res.data;
};

const login = async ({ email, password }) => {
  const res = await api.post("/auth/login", { email, password });
  return res.data;
};

const refreshToken = async () => {
  return await refreshSession(API_BASE_URL);
};

const logout = async () => {
  const res = await api.post("/auth/logout");
  return res.data;
};

const getMe = async () => {
  const res = await api.get("/users/me");
  return res.data;
};

const AuthService = {
  googleLogin,
  register,
  login,
  refreshToken,
  logout,
  getMe,
};

export default AuthService;
