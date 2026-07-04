import { Navigate } from "react-router";
import { getToken } from "./token";

export function GuestRoute({ children }) {
  const token = getToken();
  if (token) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}
