import { Menu, LogOut, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import adminAuthService from "../services/adminAuthService";

export default function AdminHeader({ admin, onMenuClick }) {
  const navigate = useNavigate();

  async function logout() {
    try {
      await adminAuthService.logout();
    } catch (error) {
      // Redirect even if the session has already expired on the server.
      console.error("Admin logout request failed:", error);
    } finally {
      localStorage.removeItem("techsach_admin_token");
      navigate("/admin/login", { replace: true });
    }
  }

  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#EAE5DE] bg-white/95 px-5 backdrop-blur sm:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-[#514B43] hover:bg-[#F7F4EF] lg:hidden"
          aria-label="Open navigation"
        >
          <Menu size={21} />
        </button>

        <div>
          <p className="text-sm font-semibold text-[#29251F]">
            Admin workspace
          </p>
          <p className="mt-0.5 text-xs text-[#999187]">
            Manage your digital presence
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <span className="hidden text-sm text-[#6F685F] sm:block">
          {admin?.name || "Administrator"}
        </span>

        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-1.5 text-xs font-medium text-[#81786D] hover:text-[#A37547] md:flex"
        >
          Website <ExternalLink size={13} />
        </a>

        <button
          onClick={logout}
          className="inline-flex items-center gap-2 rounded-xl border border-[#EAE5DE] px-3 py-2.5 text-xs font-semibold text-[#625B52] transition hover:border-[#D6C6B3] hover:bg-[#FAF8F5]"
        >
          <LogOut size={15} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}