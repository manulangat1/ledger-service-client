import React from "react";
import { checkToken } from "../helpers/helper";
import { Navigate } from "react-router";
import type { JSX } from "react/jsx-runtime";
interface ProtectedRouteProps {
  children: JSX.Element;
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
  const auth = checkToken();

  if (!auth) {
    return <Navigate to="/login" />;
  } else {
    return children;
  }
}

export default ProtectedRoute;
