import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Trash2, Save } from "lucide-react";
import adminService from "../services/adminService";

const dateLabel = (value) =>
  value ? new Date(value).toLocaleString("en-IN") : "—";

export default function AdminSubmissionDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    adminService
      .getSubmission(id)
      .then(({ data }) => {
        const submission = data.item || data;
        setItem(submission);
        setNote(submission.adminNote || "");
      })
      .catch((err) => {
        setError(err.response?.data?.message || "Unable to load submission.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  async function update(payload) {
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const { data } = await adminService.updateSubmission(id, payload);
      setItem(data.item || { ...item, ...payload });
      setMessage("Submission updated successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update submission.");
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    if (!window.confirm("Delete this submission permanently?")) return;

    try {
      await adminService.deleteSubmission(id);
      navigate("/admin/submissions", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete submission.");
    }
  }

  if (loading) {
    return <div className="py-20 text-center text-sm text-[#8A8379]">Loading submission...</div>;
  }

  if (!item) {
    return (
      <div>
        <p className="text-sm text-rose-700">{error || "Submission not found."}</p>
        <Link to="/admin/submissions" className="mt-4 inline-block text-sm text-[#A37547]">
          Back to submissions
        </Link>
      </div>
    );
  }

  const fieldClass =
    "mt-2 w-full rounded-xl border border-[#EAE5DE] bg-white px-4 py-3 text-sm outline-none focus:border-[#C9B394] focus:ring-0";

  return (
    <div>
      <Link
        to="/admin/submissions"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#8A8379] hover:text-[#A37547]"
      >
        <ArrowLeft size={16} /> Back to submissions
      </Link>

      <div className="mb-7 mt-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A37547]">
          Submission details
        </p>
        <h1 className="mt-2 text-3xl font-semibold">{item.name}</h1>
        <p className="mt-2 text-sm text-[#8A8379]">
          Received {dateLabel(item.createdAt)}
        </p>
      </div>

      {error && <div className="mb-4 rounded-xl bg-rose-50 p-4 text-sm text-rose-700">{error}</div>}
      {message && <div className="mb-4 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">{message}</div>}

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <section className="rounded-2xl border border-[#EAE5DE] bg-white p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#A39B91]">Email</p>
              <a href={`mailto:${item.email}`} className="mt-2 block text-sm text-[#A37547]">
                {item.email}
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#A39B91]">Phone</p>
              <p className="mt-2 text-sm text-[#39332C]">{item.phone || "Not provided"}</p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#A39B91]">Service</p>
              <p className="mt-2 text-sm text-[#39332C]">{item.service || "General enquiry"}</p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#A39B91]">Message</p>
              <p className="mt-2 whitespace-pre-wrap rounded-xl bg-[#FAF8F5] p-5 text-sm leading-7 text-[#514A41]">
                {item.message}
              </p>
            </div>
          </div>
        </section>

        <aside className="h-fit rounded-2xl border border-[#EAE5DE] bg-white p-6">
          <h2 className="font-semibold">Manage submission</h2>

          <label className="mt-6 block text-sm font-medium text-[#504940]">
            Status
            <select
              value={item.status}
              onChange={(e) => {
                const status = e.target.value;
                setItem((current) => ({ ...current, status }));
                update({ status });
              }}
              className={fieldClass}
            >
              <option value="new">New</option>
              <option value="pending">Pending</option>
              <option value="replied">Replied</option>
              <option value="resolved">Resolved</option>
            </select>
          </label>

          <label className="mt-5 block text-sm font-medium text-[#504940]">
            Internal note
            <textarea
              rows={5}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className={fieldClass}
              placeholder="Add a private note..."
            />
          </label>

          <button
            disabled={saving}
            onClick={() => update({ adminNote: note })}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#29251F] px-4 py-3 text-sm font-semibold text-white hover:bg-[#A37547] disabled:opacity-60"
          >
            <Save size={15} /> {saving ? "Saving..." : "Save note"}
          </button>

          <button
            onClick={remove}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 px-4 py-3 text-sm font-semibold text-rose-700 hover:bg-rose-50"
          >
            <Trash2 size={15} /> Delete submission
          </button>
        </aside>
      </div>
    </div>
  );
}