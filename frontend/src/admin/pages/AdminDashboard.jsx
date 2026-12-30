
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FolderKanban,
  Inbox,
  RefreshCw,
  ArrowUpRight,
  Clock3,
  Sparkles,
} from "lucide-react";
import adminService from "../services/adminService";
import AdminStatCard from "../components/AdminStatCard";

const dateLabel = (value) =>
  value
    ? new Date(value).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "—";

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [recent, setRecent] = useState([]);
  const [projectCount, setProjectCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadDashboard() {
    setLoading(true);
    setError("");

    try {
      const [contactResult, projectResult] = await Promise.all([
        adminService.dashboardStats(),
        adminService.getProjectStats(),
      ]);

      setStats(contactResult.data.stats || {});
      setRecent(contactResult.data.recent || []);
      setProjectCount(projectResult.data.stats?.total ?? 0);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load dashboard information."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  const statItems = [
    {
      label: "Total enquiries",
      value: stats.total ?? 0,
      icon: Inbox,
      description: "All website submissions",
    },
    {
      label: "New enquiries",
      value: stats.new ?? 0,
      icon: Clock3,
      description: "Awaiting your review",
    },
    {
      label: "Pending enquiries",
      value: stats.pending ?? 0,
      icon: Inbox,
      description: "Currently in progress",
    },
    {
      label: "Portfolio projects",
      value: projectCount,
      icon: FolderKanban,
      description: "Published and managed projects",
    },
  ];

  return (
    <div className="min-w-0 space-y-7 sm:space-y-9">
      <style>{`
        .dashboard-stat-grid > * {
          min-width: 0;
          transition: transform .25s ease, box-shadow .25s ease;
        }

        .dashboard-stat-grid > *:hover {
          transform: translateY(-3px);
        }

        .dashboard-refresh {
          transition: all .2s ease;
        }

        .dashboard-refresh:hover {
          background: #003B36;
          color: white;
          border-color: #003B36;
        }

        .dashboard-refresh:disabled {
          opacity: .65;
          cursor: wait;
        }

        .dashboard-enquiry {
          transition: background .2s ease;
        }

        .dashboard-enquiry:hover {
          background: #F5F7F5;
        }

        .dashboard-enquiry:last-child {
          border-bottom: 0;
        }

        .dashboard-status {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          padding: 6px 11px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .3px;
          text-transform: capitalize;
          background: #EAF2EF;
          color: #07564E;
        }

        @media (max-width: 480px) {
          .dashboard-heading {
            font-size: 27px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .dashboard-stat-grid > *,
          .dashboard-refresh,
          .dashboard-enquiry {
            transition: none;
          }
        }
      `}</style>

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-px w-7 bg-[#A37547]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A37547]">
              Administration / Overview
            </p>
          </div>

          <h1 className="dashboard-heading text-3xl font-bold tracking-tight text-[#003B36] sm:text-4xl">
            Dashboard
          </h1>

          <p className="mt-2 max-w-lg text-sm leading-6 text-[#78847E]">
            Welcome to your workspace. Here's what's happening with your website.
          </p>
        </div>

        <button
          type="button"
          onClick={loadDashboard}
          disabled={loading}
          className="dashboard-refresh inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-xl border border-[#DCE6E1] bg-white px-4 py-3 text-xs font-bold text-[#003B36] shadow-sm"
        >
          <RefreshCw
            size={15}
            className={loading ? "animate-spin" : ""}
          />
          {loading ? "Refreshing..." : "Refresh data"}
        </button>
      </div>

      {/* WELCOME PANEL */}
      <section className="relative overflow-hidden rounded-2xl bg-[#003B36] p-6 text-white shadow-sm sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-2 -top-14 h-44 w-44 rounded-full border border-[#A37547]/40" />
        <div className="pointer-events-none absolute -bottom-24 right-32 h-48 w-48 rounded-full bg-[#07564E]/70 blur-2xl" />

        <div className="relative z-10 max-w-xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
            <Sparkles size={13} className="text-[#D8B58E]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#E4D0B8]">
              Your workspace
            </span>
          </div>

          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
            Manage your digital presence.
          </h2>

          <p className="mt-2 text-xs leading-6 text-white/65 sm:text-sm">
            Keep track of your projects, enquiries, and website activity from one place.
          </p>
        </div>
      </section>

      {/* ERROR */}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
        >
          {error}
        </div>
      )}

      {/* STATISTICS */}
      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#003B36]">
              At a glance
            </h2>
            <p className="mt-1 text-xs text-[#87928C]">
              Your website performance overview
            </p>
          </div>

          <span className="rounded-lg bg-[#EAF2EF] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#07564E]">
            Live overview
          </span>
        </div>

        <div className="dashboard-stat-grid grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statItems.map((item) => (
            <AdminStatCard
              key={item.label}
              label={item.label}
              value={loading ? "..." : item.value}
              icon={item.icon}
              description={item.description}
            />
          ))}
        </div>
      </section>

      {/* RECENT ENQUIRIES */}
      <section className="overflow-hidden rounded-2xl border border-[#E7EBE8] bg-white shadow-[0_8px_30px_rgba(0,59,54,0.035)]">
        <div className="flex flex-col gap-4 border-b border-[#E7EBE8] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF2EF] text-[#07564E]">
                <Inbox size={17} />
              </div>

              <div>
                <h2 className="text-sm font-bold text-[#003B36]">
                  Recent enquiries
                </h2>
                <p className="mt-1 text-[11px] text-[#89948E]">
                  Latest messages received from your website
                </p>
              </div>
            </div>
          </div>

          <Link
            to="/admin/submissions"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#E7EBE8] px-3.5 py-2.5 text-xs font-bold text-[#07564E] transition hover:border-[#07564E] hover:bg-[#F5F7F5]"
          >
            View all enquiries
            <ArrowUpRight size={15} />
          </Link>
        </div>

        {loading ? (
          <div className="px-5 py-16 text-center">
            <RefreshCw
              size={22}
              className="mx-auto animate-spin text-[#A37547]"
            />
            <p className="mt-3 text-xs text-[#89948E]">
              Loading enquiries...
            </p>
          </div>
        ) : recent.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F7F5] text-[#07564E]">
              <Inbox size={22} />
            </div>
            <h3 className="mt-4 text-sm font-bold text-[#003B36]">
              No enquiries yet
            </h3>
            <p className="mt-2 text-xs text-[#89948E]">
              New website submissions will appear here.
            </p>
          </div>
        ) : (
          <div>
            {recent.map((item) => (
              <Link
                key={item._id}
                to={`/admin/submissions/${item._id}`}
                className="dashboard-enquiry flex flex-col gap-3 border-b border-[#EDF1EE] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF2EF] text-xs font-bold uppercase text-[#07564E]">
                    {item.name?.trim()?.charAt(0) || "?"}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#003B36]">
                      {item.name}
                    </p>
                    <p className="mt-1 truncate text-xs text-[#87928C]">
                      {item.email}
                    </p>
                    <p className="mt-1 truncate text-[11px] text-[#A37547]">
                      {item.service || "General enquiry"}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 sm:flex-col sm:items-end">
                  <span className="dashboard-status">
                    {item.status || "New"}
                  </span>

                  <p className="text-[10px] text-[#9AA49F]">
                    {dateLabel(item.createdAt)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
