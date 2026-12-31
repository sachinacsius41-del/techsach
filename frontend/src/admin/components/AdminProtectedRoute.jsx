import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import adminAuthService from "../services/adminAuthService";

export default function AdminProtectedRoute() {
  const [status, setStatus] = useState("checking");
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    let active = true;

    async function verifySession() {
      try {
        const { data } = await adminAuthService.getMe();

        if (active) {
          setAdmin(data.admin);
          setStatus("authenticated");
        }
      } catch {
        if (active) {
          setAdmin(null);
          setStatus("unauthenticated");
        }
      }
    }

    verifySession();

    return () => {
      active = false;
    };
  }, []);

  if (status === "checking") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F7F5]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-[#E7EBE8] border-t-[#003B36]" />
          <p className="text-sm font-semibold text-[#003B36]">
            Verifying admin session...
          </p>
        </div>
      </div>
    );
  }

  if (status !== "authenticated") {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet context={{ admin }} />;
}
