import { useState } from "react";
import { KeyRound, Save, ShieldCheck } from "lucide-react";
import adminService from "../services/adminService";

export default function AdminSettings() {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function change(e) {
    setForm((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (form.newPassword.length < 8) {
      setError("New password must contain at least 8 characters.");
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }

    setSaving(true);

    try {
      const { data } = await adminService.changePassword({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });

      setSuccess(data.message || "Password changed successfully.");
      setForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      setError(err.response?.data?.message || "Unable to change password.");
    } finally {
      setSaving(false);
    }
  }

  const fieldClass =
    "mt-2 w-full rounded-xl border border-[#EAE5DE] bg-[#FCFBF9] px-4 py-3 text-sm outline-none focus:border-[#C9B394] focus:ring-0";

  return (
    <div>
      <div className="mb-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A37547]">
          Preferences
        </p>
        <h1 className="mt-2 text-3xl font-semibold">Settings</h1>
        <p className="mt-2 text-sm text-[#8A8379]">
          Manage your admin account security.
        </p>
      </div>

      <section className="max-w-2xl rounded-2xl border border-[#EAE5DE] bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3 border-b border-[#F0EDE8] pb-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F6F1EA] text-[#A37547]">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h2 className="font-semibold">Account security</h2>
            <p className="mt-1 text-xs text-[#999187]">
              Update your administrator password.
            </p>
          </div>
        </div>

        {error && <p className="mt-5 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
        {success && <p className="mt-5 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{success}</p>}

        <form onSubmit={submit} className="mt-6 space-y-5">
          <label className="block text-sm font-medium text-[#504940]">
            Current password
            <input
              required
              type="password"
              name="currentPassword"
              autoComplete="current-password"
              value={form.currentPassword}
              onChange={change}
              className={fieldClass}
            />
          </label>

          <label className="block text-sm font-medium text-[#504940]">
            New password
            <input
              required
              type="password"
              name="newPassword"
              autoComplete="new-password"
              value={form.newPassword}
              onChange={change}
              className={fieldClass}
            />
          </label>

          <label className="block text-sm font-medium text-[#504940]">
            Confirm new password
            <input
              required
              type="password"
              name="confirmPassword"
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={change}
              className={fieldClass}
            />
          </label>

          <button
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#29251F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#A37547] disabled:opacity-60"
          >
            <KeyRound size={16} />
            {saving ? "Updating..." : "Update password"}
          </button>
        </form>
      </section>
    </div>
  );
}