import React from "react";
import { checkAdminToken } from "../helpers/helper";
import { Navigate } from "react-router";
import type { JSX } from "react/jsx-runtime";
interface ProtectedRouteProps {
  children: JSX.Element;
}

function AdminProtectedRoute({ children }: ProtectedRouteProps) {
  const auth = checkAdminToken();

  if (!auth) {
    return <Navigate to="/admin-login" />;
  } else {
    return children;
  }
}

export default AdminProtectedRoute;
