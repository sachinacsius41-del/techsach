import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import adminService from "../services/adminService";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [admin, setAdmin] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    adminService
      .me()
      .then(({ data }) => {
        if (active) setAdmin(data.admin);
      })
      .catch(() => {
        localStorage.removeItem("techsach_admin_token");
        navigate("/admin/login", { replace: true });
      });

    return () => {
      active = false;
    };
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#29251F]">
      <AdminSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen lg:pl-[260px]">
        <AdminHeader
          admin={admin}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1500px] px-5 py-7 sm:px-8 lg:px-10 lg:py-9">
          <Outlet context={{ admin }} />
        </main>
      </div>
    </div>
  );
}