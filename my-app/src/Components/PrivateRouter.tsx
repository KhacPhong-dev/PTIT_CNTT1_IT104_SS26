import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";

interface PrivateRouterProps {
  children: ReactNode;
}

function PrivateRouter({ children }: PrivateRouterProps) {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

export default PrivateRouter;
