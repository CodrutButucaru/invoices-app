import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { Navigate, useLocation } from "react-router-dom";
import type { ReactElement } from "react";

export default function ProtectedRoute({ children }: { children: ReactElement }) {
  const token = useSelector((s: RootState) => s.auth.token);
  const loc = useLocation();
  if (!token) return <Navigate to="/login" replace state={{ from: loc }} />;
  return children;
}
