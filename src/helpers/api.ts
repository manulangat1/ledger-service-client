import axios, { AxiosHeaders } from "axios";

const api = axios.create({
  baseURL: import.meta.env.BASE_URL,
});

api.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem("ledger-client") ??
      localStorage.getItem("ledger-admin");
    if (token) {
      config.headers = new AxiosHeaders({
        ...config.headers,
        Authorization: `Bearer ${token}`,
      });
    }
    return config;
  },
  (error) => Promise.reject(error)
);
export default api;
