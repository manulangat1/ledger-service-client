import { jwtDecode } from "jwt-decode";
import type { JwtPayload } from "jwt-decode";
export const checkToken = () => {
  const token = localStorage.getItem("ledger-client");

  if (!token) return false;

  const decodedToken = jwtDecode<JwtPayload>(token);

  if (!decodedToken?.exp) {
    localStorage.removeItem("ledger-client");
    return false;
  }

  if (decodedToken.exp * 1000 < Date.now()) {
    localStorage.removeItem("ledger-client");
    return false;
  }

  return true;
};

export const checkAdminToken = () => {
  const token = localStorage.getItem("ledger-admin");

  if (!token) return false;

  const decodedToken = jwtDecode<JwtPayload>(token);

  if (!decodedToken?.exp) {
    localStorage.removeItem("ledger-admin");
    return false;
  }

  if (decodedToken.exp * 1000 < Date.now()) {
    localStorage.removeItem("ledger-admin");
    return false;
  }

  return true;
};

export interface ErrorResponse {
  message?: string;
  [key: string]: any;
}
