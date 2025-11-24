import axios from "axios";

const VITE_APP_BASE_URL = import.meta.env.VITE_APP_BASE_URL;

const LOGIN_URL = `${VITE_APP_BASE_URL}/auth/token`;
const ADMIN_LOGIN_URL = `${VITE_APP_BASE_URL}/auth/admin/token`;
const login = async (email: string, password: string) => {
  const res = axios.post(LOGIN_URL, { email, password });
  return res;
};

const adminLogin = async (email: string, password: string) => {
  const res = axios.post(ADMIN_LOGIN_URL, { email, password });
  return res;
};

export { login, adminLogin };
