import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, RefreshCw, Inbox } from "lucide-react";
import adminService from "../services/adminService";

const dateLabel = (value) =>
  value
    ? new Date(value).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "—";

const statusStyle = {
  new: "bg-rose-50 text-rose-700",
  pending: "bg-amber-50 text-amber-700",
  replied: "bg-blue-50 text-blue-700",
  resolved: "bg-emerald-50 text-emerald-700",
};

export default function AdminSubmissions() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");

    try {
      const { data } = await adminService.getSubmissions({
        limit: 100,
        search,
        status,
      });

      setItems(data.items || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load submissions.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(load, 300);
    return () => clearTimeout(timer);
  }, [search, status]);

  return (
    <div>
      <div className="mb-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A37547]">
          Communication
        </p>
        <h1 className="mt-2 text-3xl font-semibold">Submissions</h1>
        <p className="mt-2 text-sm text-[#8A8379]">
          View and manage messages submitted through your website.
        </p>
      </div>

      {error && (
        <div className="mb-5 rounded-xl bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      )}

      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <div className="flex min-w-[220px] flex-1 items-center gap-2 rounded-xl border border-[#EAE5DE] bg-white px-4 focus-within:border-[#EAE5DE]">
          <Search size={17} className="shrink-0 text-[#A39B91]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search enquiries..."
            className="w-full border-0 bg-transparent py-3 text-sm outline-none ring-0 focus:border-0 focus:outline-none focus:ring-0"
          />
        </div>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-xl border border-[#EAE5DE] bg-white px-4 py-3 text-sm text-[#625B52] outline-none focus:border-[#EAE5DE] focus:ring-0"
        >
          <option value="">All statuses</option>
          <option value="new">New</option>
          <option value="pending">Pending</option>
          <option value="replied">Replied</option>
          <option value="resolved">Resolved</option>
        </select>

        <button
          onClick={load}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#EAE5DE] bg-white px-4 py-3 text-sm font-semibold text-[#625B52] hover:bg-[#FAF8F5]"
        >
          <RefreshCw size={15} /> Refresh
        </button>
      </div>

      <section className="overflow-hidden rounded-2xl border border-[#EAE5DE] bg-white">
        {loading ? (
          <div className="p-12 text-center text-sm text-[#8A8379]">
            Loading submissions...
          </div>
        ) : items.length === 0 ? (
          <div className="p-14 text-center">
            <Inbox size={30} className="mx-auto text-[#B4AA9D]" />
            <p className="mt-3 font-semibold">No submissions found</p>
            <p className="mt-1 text-sm text-[#999187]">
              New website enquiries will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-[#FAF8F5] text-[10px] uppercase tracking-[0.15em] text-[#948B80]">
                <tr>
                  <th className="px-5 py-4">Contact</th>
                  <th className="px-5 py-4">Service</th>
                  <th className="px-5 py-4">Received</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F0EDE8]">
                {items.map((item) => (
                  <tr key={item._id} className="hover:bg-[#FCFBF9]">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-[#39332C]">{item.name}</p>
                      <p className="mt-1 text-xs text-[#999187]">{item.email}</p>
                    </td>
                    <td className="px-5 py-4 text-[#71695F]">
                      {item.service || "General enquiry"}
                    </td>
                    <td className="px-5 py-4 text-xs text-[#8A8379]">
                      {dateLabel(item.createdAt)}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold capitalize ${
                          statusStyle[item.status] || "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        to={`/admin/submissions/${item._id}`}
                        className="font-semibold text-[#A37547] hover:underline"
                      >
                        View details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}