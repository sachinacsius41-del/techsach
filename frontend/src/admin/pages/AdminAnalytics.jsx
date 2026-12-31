
import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  Users,
  Eye,
  Clock3,
  RefreshCw,
  Download,
  Globe,
  Monitor,
  Laptop,
  TrendingUp,
  FileText,
  CalendarDays,
  MapPin,
} from "lucide-react";

import api from "../../services/api";

const formatNumber = (value) =>
  new Intl.NumberFormat("en-IN").format(value || 0);

const formatDuration = (seconds = 0) => {
  if (seconds < 60) return `${seconds}s`;

  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;

  return remaining
    ? `${minutes}m ${remaining}s`
    : `${minutes}m`;
};

const dateInput = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getLocationLabel = (item) => {
  const parts = [
    item.city && item.city !== "Unknown" ? item.city : "",
    item.region && item.region !== "Unknown" ? item.region : "",
    item.country && item.country !== "Unknown" ? item.country : "",
  ].filter(Boolean);

  return parts.length ? parts.join(", ") : "Location unavailable";
};

function StatCard({ title, value, description, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-[#E7EBE8] bg-white p-5 shadow-[0_8px_30px_rgba(0,59,54,0.035)] transition duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#87928C]">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold tracking-tight text-[#003B36]">
            {value}
          </h3>

          <p className="mt-2 text-[11px] text-[#89948E]">
            {description}
          </p>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF2EF] text-[#07564E]">
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}

function SectionCard({ title, subtitle, icon: Icon, children }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#E7EBE8] bg-white shadow-[0_8px_30px_rgba(0,59,54,0.035)]">
      <div className="flex items-center gap-3 border-b border-[#E7EBE8] px-5 py-5 sm:px-6">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF2EF] text-[#07564E]">
          <Icon size={17} />
        </div>

        <div>
          <h2 className="text-sm font-bold text-[#003B36]">
            {title}
          </h2>

          <p className="mt-1 text-[11px] text-[#89948E]">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}

function EmptyState({ message = "No data available yet." }) {
  return (
    <div className="py-8 text-center">
      <Activity size={22} className="mx-auto text-[#A8B3AC]" />
      <p className="mt-3 text-xs text-[#89948E]">{message}</p>
    </div>
  );
}

function DataBars({ items, labelKey, valueKey }) {
  if (!items?.length) {
    return <EmptyState />;
  }

  const maximum = Math.max(
    ...items.map((item) => Number(item[valueKey]) || 0),
    1
  );

  return (
    <div className="space-y-5">
      {items.map((item, index) => {
        const value = Number(item[valueKey]) || 0;
        const percentage = (value / maximum) * 100;

        return (
          <div key={`${item[labelKey]}-${index}`}>
            <div className="mb-2 flex items-center justify-between gap-3">
              <p className="truncate text-xs font-semibold text-[#40534A]">
                {item[labelKey] || "Unknown"}
              </p>

              <span className="shrink-0 text-xs font-bold text-[#003B36]">
                {formatNumber(value)}
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-[#EDF1EE]">
              <div
                className="h-full rounded-full bg-[#07564E] transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function LocationDetails({ item }) {
  const locationAvailable =
    (item.city && item.city !== "Unknown") ||
    (item.region && item.region !== "Unknown") ||
    (item.country && item.country !== "Unknown");

  return (
    <div className="flex min-w-0 items-start gap-2.5">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF2EF] text-[#07564E]">
        <MapPin size={15} />
      </div>

      <div className="min-w-0">
        <p className="truncate text-xs font-bold text-[#003B36]">
          {locationAvailable
            ? getLocationLabel(item)
            : "Location unavailable"}
        </p>

        <p className="mt-1 text-[10px] text-[#89948E]">
          {item.countryCode
            ? `Country code: ${item.countryCode}`
            : "Approximate visitor location"}
        </p>
      </div>
    </div>
  );
}

export default function AdminAnalytics() {
  const today = new Date();
  const defaultStart = new Date();
  defaultStart.setDate(defaultStart.getDate() - 29);

  const [from, setFrom] = useState(dateInput(defaultStart));
  const [to, setTo] = useState(dateInput(today));
  const [interval, setInterval] = useState("daily");

  const [overview, setOverview] = useState({});
  const [live, setLive] = useState([]);
  const [pages, setPages] = useState([]);
  const [sources, setSources] = useState([]);
  const [devices, setDevices] = useState({});
  const [locations, setLocations] = useState([]);
  const [history, setHistory] = useState([]);

  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");

  const loadAnalytics = useCallback(async () => {
    if (!from || !to || from > to) {
      setError("Please select a valid date range.");
      return;
    }

    setLoading(true);
    setError("");

    const params = { from, to };

    try {
      const results = await Promise.all([
        api.get("/analytics/admin/overview", { params }),
        api.get("/analytics/admin/live"),
        api.get("/analytics/admin/pages", { params }),
        api.get("/analytics/admin/sources", { params }),
        api.get("/analytics/admin/devices", { params }),
        api.get("/analytics/admin/locations", { params }),
        api.get("/analytics/admin/history", {
          params: { ...params, interval },
        }),
      ]);

      setOverview(results[0].data.stats || {});
      setLive(results[1].data.sessions || []);
      setPages(results[2].data.pages || []);
      setSources(results[3].data.sources || []);
      setDevices(results[4].data || {});
      setLocations(results[5].data.locations || []);
      setHistory(results[6].data.history || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load website analytics. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [from, to, interval]);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  const exportCSV = async () => {
    setExporting(true);
    setError("");

    try {
      const response = await api.get("/analytics/admin/export", {
        params: { from, to },
        responseType: "blob",
      });

      const blob = new Blob([response.data], {
        type: "text/csv;charset=utf-8;",
      });

      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement("a");

      anchor.href = url;
      anchor.download = "techsach-analytics.csv";

      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();

      window.URL.revokeObjectURL(url);
    } catch {
      setError("Unable to export analytics data.");
    } finally {
      setExporting(false);
    }
  };

  const statItems = [
    {
      title: "Total visitors",
      value: formatNumber(overview.visitors),
      description: "Unique visitors in selected period",
      icon: Users,
    },
    {
      title: "Page views",
      value: formatNumber(overview.pageViews),
      description: "Total pages viewed",
      icon: Eye,
    },
    {
      title: "Total sessions",
      value: formatNumber(overview.sessions),
      description: "Website visits in selected period",
      icon: Monitor,
    },
    {
      title: "Active visitors",
      value: formatNumber(overview.activeVisitors),
      description: "Active within the last 5 minutes",
      icon: Activity,
    },
  ];

  const maxViews = Math.max(
    ...history.map((item) => item.pageViews || 0),
    1
  );

  return (
    <div className="min-w-0 space-y-7 sm:space-y-9">
      {/* Header */}
      <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="h-px w-7 bg-[#A37547]" />

            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A37547]">
              Administration / Website performance
            </p>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[#003B36] sm:text-4xl">
            Website Analytics
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-[#78847E]">
            Understand your visitors, traffic sources and website performance.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={loadAnalytics}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DCE6E1] bg-white px-4 py-3 text-xs font-bold text-[#003B36] transition hover:border-[#07564E] hover:bg-[#F5F7F5] disabled:cursor-wait disabled:opacity-60"
          >
            <RefreshCw
              size={15}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <button
            type="button"
            onClick={exportCSV}
            disabled={exporting || loading}
            className="inline-flex items-center gap-2 rounded-xl bg-[#003B36] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#07564E] disabled:cursor-wait disabled:opacity-60"
          >
            <Download size={15} />
            {exporting ? "Exporting..." : "Export CSV"}
          </button>
        </div>
      </div>

      {/* Date Filters */}
      <section className="flex flex-col gap-4 rounded-2xl border border-[#E7EBE8] bg-white p-5 shadow-sm lg:flex-row lg:items-end">
        <div className="flex flex-1 flex-col gap-4 sm:flex-row">
          <label className="flex-1">
            <span className="mb-2 block text-[11px] font-bold text-[#68766F]">
              From date
            </span>

            <input
              type="date"
              value={from}
              max={to || undefined}
              onChange={(event) => setFrom(event.target.value)}
              className="w-full rounded-xl border border-[#E3E9E5] bg-[#FAFBFA] px-3 py-3 text-xs text-[#003B36] outline-none transition focus:border-[#07564E]"
            />
          </label>

          <label className="flex-1">
            <span className="mb-2 block text-[11px] font-bold text-[#68766F]">
              To date
            </span>

            <input
              type="date"
              value={to}
              min={from || undefined}
              max={dateInput(today)}
              onChange={(event) => setTo(event.target.value)}
              className="w-full rounded-xl border border-[#E3E9E5] bg-[#FAFBFA] px-3 py-3 text-xs text-[#003B36] outline-none transition focus:border-[#07564E]"
            />
          </label>

          <label className="flex-1">
            <span className="mb-2 block text-[11px] font-bold text-[#68766F]">
              Chart interval
            </span>

            <select
              value={interval}
              onChange={(event) => setInterval(event.target.value)}
              className="w-full rounded-xl border border-[#E3E9E5] bg-[#FAFBFA] px-3 py-3 text-xs text-[#003B36] outline-none transition focus:border-[#07564E]"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </label>
        </div>

        <button
          type="button"
          onClick={loadAnalytics}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#EAF2EF] px-5 py-3 text-xs font-bold text-[#07564E] transition hover:bg-[#DCEBE4] disabled:opacity-60"
        >
          <CalendarDays size={15} />
          Apply filters
        </button>
      </section>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
        >
          {error}
        </div>
      )}

      {/* Overview */}
      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#003B36]">
              Website overview
            </h2>

            <p className="mt-1 text-xs text-[#87928C]">
              Performance for the selected period
            </p>
          </div>

          <span className="inline-flex items-center gap-2 rounded-lg bg-[#EAF2EF] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#07564E]">
            <span className="h-2 w-2 rounded-full bg-[#16A36A]" />
            Live tracking
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statItems.map((item) => (
            <StatCard
              key={item.title}
              {...item}
              value={loading ? "..." : item.value}
            />
          ))}
        </div>
      </section>

      {/* Historical Chart */}
      <SectionCard
        title="Traffic history"
        subtitle="Page views over time"
        icon={TrendingUp}
      >
        {history.length === 0 ? (
          <EmptyState
            message={
              loading
                ? "Loading historical traffic..."
                : "No historical traffic recorded for this period."
            }
          />
        ) : (
          <div className="space-y-4">
            <div className="flex h-[220px] items-end gap-2 overflow-x-auto border-b border-[#E7EBE8] pb-2">
              {history.map((item, index) => {
                const height = Math.max(
                  (item.pageViews / maxViews) * 100,
                  3
                );

                return (
                  <div
                    key={`${item.date}-${index}`}
                    className="group flex h-full min-w-[34px] flex-1 flex-col items-center justify-end gap-2"
                    title={`${item.date}: ${formatNumber(item.pageViews)} views`}
                  >
                    <span className="text-[9px] font-bold text-[#07564E] opacity-0 transition group-hover:opacity-100">
                      {formatNumber(item.pageViews)}
                    </span>

                    <div
                      className="w-full max-w-[42px] rounded-t-md bg-[#07564E] transition-all duration-500 group-hover:bg-[#A37547]"
                      style={{ height: `${height}%` }}
                    />

                    <span className="max-w-full truncate text-[9px] text-[#89948E]">
                      {item.date}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-5 text-[11px] text-[#78847E]">
              <span>
                Total page views:{" "}
                <strong className="text-[#003B36]">
                  {formatNumber(
                    history.reduce(
                      (sum, item) => sum + (item.pageViews || 0),
                      0
                    )
                  )}
                </strong>
              </span>

              <span>
                Data points:{" "}
                <strong className="text-[#003B36]">
                  {history.length}
                </strong>
              </span>
            </div>
          </div>
        )}
      </SectionCard>

      {/* Traffic Sources and Popular Pages */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <SectionCard
          title="Traffic sources"
          subtitle="Where your visitors come from"
          icon={Globe}
        >
          <DataBars
            items={sources}
            labelKey="source"
            valueKey="visitors"
          />
        </SectionCard>

        <SectionCard
          title="Popular pages"
          subtitle="Most viewed website pages"
          icon={FileText}
        >
          <DataBars
            items={pages}
            labelKey="path"
            valueKey="pageViews"
          />
        </SectionCard>
      </div>

      {/* Devices and Locations */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <SectionCard
          title="Devices"
          subtitle="Visitor device distribution"
          icon={Laptop}
        >
          <div className="space-y-6">
            <DataBars
              items={(devices.devices || []).map((item) => ({
                ...item,
                name: item._id,
              }))}
              labelKey="name"
              valueKey="count"
            />

            <div className="border-t border-[#EDF1EE] pt-5">
              <p className="mb-3 text-[11px] font-bold text-[#68766F]">
                Browsers
              </p>

              <DataBars
                items={(devices.browsers || []).map((item) => ({
                  ...item,
                  name: item._id,
                }))}
                labelKey="name"
                valueKey="count"
              />
            </div>

            <div className="border-t border-[#EDF1EE] pt-5">
              <p className="mb-3 text-[11px] font-bold text-[#68766F]">
                Operating systems
              </p>

              <DataBars
                items={(devices.operatingSystems || []).map((item) => ({
                  ...item,
                  name: item._id,
                }))}
                labelKey="name"
                valueKey="count"
              />
            </div>
          </div>
        </SectionCard>

        {/* Visitor Locations */}
        <SectionCard
          title="Visitor locations"
          subtitle="Approximate city, region and country distribution"
          icon={Globe}
        >
          {locations.length === 0 ? (
            <EmptyState
              message={
                loading
                  ? "Loading visitor locations..."
                  : "Location information is not available yet."
              }
            />
          ) : (
            <div className="space-y-3">
              {locations.map((item, index) => (
                <div
                  key={`${item.countryCode}-${item.country}-${item.region}-${item.city}-${index}`}
                  className="flex items-center justify-between gap-4 rounded-xl border border-[#EDF1EE] p-3 transition hover:border-[#C9DAD1] hover:bg-[#FAFBFA]"
                >
                  <div className="min-w-0 flex-1">
                    <LocationDetails item={item} />
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-sm font-bold text-[#07564E]">
                      {formatNumber(item.visitors)}
                    </p>

                    <p className="mt-1 text-[10px] text-[#89948E]">
                      Visitors
                    </p>

                    <p className="mt-1 text-[10px] text-[#89948E]">
                      {formatNumber(item.pageViews)} views
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      </div>

      {/* Live Visitors */}
      <SectionCard
        title="Live visitors"
        subtitle="Sessions active within the last five minutes"
        icon={Activity}
      >
        {live.length === 0 ? (
          <EmptyState
            message={
              loading
                ? "Loading active sessions..."
                : "No active visitors right now."
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead>
                <tr className="border-b border-[#E7EBE8] text-[10px] uppercase tracking-wider text-[#89948E]">
                  <th className="pb-3 pr-4 font-bold">Current page</th>
                  <th className="pb-3 pr-4 font-bold">Location</th>
                  <th className="pb-3 pr-4 font-bold">Device</th>
                  <th className="pb-3 pr-4 font-bold">Source</th>
                  <th className="pb-3 pr-4 font-bold">Page views</th>
                  <th className="pb-3 font-bold">Last activity</th>
                </tr>
              </thead>

              <tbody>
                {live.map((session) => (
                  <tr
                    key={session.sessionId}
                    className="border-b border-[#EDF1EE] last:border-0"
                  >
                    <td className="max-w-[180px] truncate py-4 pr-4 text-xs font-semibold text-[#003B36]">
                      {session.currentPage || "—"}
                    </td>

                    <td className="max-w-[250px] py-4 pr-4">
                      <LocationDetails item={session} />
                    </td>

                    <td className="py-4 pr-4 text-xs capitalize text-[#68766F]">
                      {session.deviceType || "Unknown"}
                    </td>

                    <td className="py-4 pr-4 text-xs capitalize text-[#68766F]">
                      {session.source || "Direct"}
                    </td>

                    <td className="py-4 pr-4 text-xs font-bold text-[#07564E]">
                      {formatNumber(session.pageViews)}
                    </td>

                    <td className="py-4 text-xs text-[#89948E]">
                      {session.lastSeenAt
                        ? new Date(session.lastSeenAt).toLocaleTimeString(
                            "en-IN",
                            {
                              hour: "2-digit",
                              minute: "2-digit",
                            }
                          )
                        : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </SectionCard>

      {/* Average Session Duration */}
      <div className="rounded-2xl border border-[#E7EBE8] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2EF] text-[#07564E]">
            <Clock3 size={20} />
          </div>

          <div>
            <p className="text-xs font-semibold text-[#87928C]">
              Average session duration
            </p>

            <h3 className="mt-1 text-2xl font-bold text-[#003B36]">
              {loading
                ? "..."
                : formatDuration(overview.averageSessionDuration)}
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}
