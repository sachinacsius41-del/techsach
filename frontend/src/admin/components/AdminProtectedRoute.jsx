import { Navigate, Outlet } from "react-router-dom";

export default function AdminProtectedRoute() {
  const token = localStorage.getItem("techsach_admin_token");

  return token ? <Outlet /> : <Navigate to="/admin/login" replace />;
}