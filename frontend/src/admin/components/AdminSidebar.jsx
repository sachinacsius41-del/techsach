
import { Link, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  Tags,
  BookOpen,
  Inbox,
  Settings,
  Globe,
  X,
  ChevronRight,
  Sparkles,
  ChartNoAxesCombined,
} from "lucide-react";

const navigation = [
  {
    name: "Dashboard",
    path: "/admin",
    icon: LayoutDashboard,
  },
  {
    name: "Analytics",
    path: "/admin/analytics",
    icon: ChartNoAxesCombined,
  },
  {
    name: "Projects",
    path: "/admin/projects",
    icon: FolderKanban,
  },
  {
    name: "Categories",
    path: "/admin/categories",
    icon: Tags,
  },
  {
    name: "Blog Management",
    path: "/admin/blogs",
    icon: BookOpen,
  },
  {
    name: "Submissions",
    path: "/admin/submissions",
    icon: Inbox,
  },
  {
    name: "Settings",
    path: "/admin/settings",
    icon: Settings,
  },
];

export default function AdminSidebar({ open = false, onClose }) {
  return (
    <>
      <style>{`
        .admin-sidebar {
          background: #171A2B;
          color: #FFFFFF;
          border-right: 1px solid rgba(255,255,255,0.07);
        }

        .admin-sidebar-menu {
          margin: 12px 10px 0;
          padding: 12px 8px;
          background: #252A43;
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px;
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.025);
        }

        .admin-sidebar-link {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 12px 13px;
          margin-bottom: 5px;
          border-radius: 10px;
          color: #AEB2C5;
          font-size: 13px;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .admin-sidebar-link:last-child {
          margin-bottom: 0;
        }

        .admin-sidebar-link:hover {
          color: #FFFFFF;
          background: rgba(255,255,255,0.07);
          transform: translateX(2px);
        }

        .admin-sidebar-link.active {
          color: #FFFFFF;
          background: #7765D8;
          box-shadow: 0 5px 15px rgba(119,101,216,0.22);
        }

        .admin-sidebar-link.active svg {
          color: #FFFFFF;
        }

        .admin-sidebar-link svg {
          flex-shrink: 0;
          color: #858BA7;
          transition: color 0.2s ease;
        }

        .admin-sidebar-link:hover svg {
          color: #FFFFFF;
        }

        .admin-sidebar-scroll {
          scrollbar-width: thin;
          scrollbar-color: rgba(255,255,255,0.16) transparent;
        }

        .admin-sidebar-scroll::-webkit-scrollbar {
          width: 4px;
        }

        .admin-sidebar-scroll::-webkit-scrollbar-track {
          background: transparent;
        }

        .admin-sidebar-scroll::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.16);
          border-radius: 10px;
        }

        .admin-sidebar-overlay {
          background: rgba(10,12,24,0.65);
          backdrop-filter: blur(3px);
        }

        @media (max-width: 1023px) {
          .admin-sidebar {
            transform: translateX(-100%);
            transition: transform 0.3s ease;
          }

          .admin-sidebar.open {
            transform: translateX(0);
          }
        }
      `}</style>

      {/* Mobile Overlay */}
      {open && (
        <div
          onClick={onClose}
          className="admin-sidebar-overlay fixed inset-0 z-[90] lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`admin-sidebar fixed left-0 top-0 z-[100] flex h-[100dvh] w-[270px] max-w-[85vw] flex-col overflow-hidden ${
          open ? "open" : ""
        }`}
      >
        {/* Logo Header */}
        <div className="flex h-[82px] shrink-0 items-center justify-between border-b border-white/[0.07] px-6">
          <Link
            to="/admin"
            onClick={onClose}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7765D8] shadow-lg shadow-[#7765D8]/20">
              <Sparkles size={21} className="text-white" />
            </div>

            <div>
              <h2 className="text-[19px] font-bold tracking-[0.12em] text-white">
                TECHSACH
              </h2>
              <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#858BA7]">
                Admin Dashboard
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[#AEB2C5] transition hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Sidebar Content */}
        <div className="admin-sidebar-scroll min-h-0 flex-1 overflow-y-auto py-7">
          <div className="px-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#858BA7]">
              Workspace
            </p>
          </div>

          <nav className="admin-sidebar-menu">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === "/admin"}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-sidebar-link ${
                      isActive ? "active" : ""
                    }`
                  }
                >
                  <Icon size={18} strokeWidth={1.8} />

                  <span className="flex-1">{item.name}</span>

                  <ChevronRight
                    size={15}
                    className="opacity-50"
                  />
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="shrink-0 border-t border-white/[0.07] p-4">
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-[#AEB2C5] transition hover:border-[#7765D8]/50 hover:bg-white/[0.08] hover:text-white"
          >
            <Globe size={17} />

            <span className="flex-1 text-xs font-medium">
              Visit Website
            </span>

            <ChevronRight size={15} />
          </Link>

          <p className="mt-4 text-center text-[10px] text-[#777D98]">
            © {new Date().getFullYear()} TECHSACH
          </p>
        </div>
      </aside>
    </>
  );
}
