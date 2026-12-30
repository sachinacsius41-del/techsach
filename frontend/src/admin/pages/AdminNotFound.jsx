import { Link } from "react-router-dom";

export default function AdminNotFound() {
  return (
    <div className="flex min-h-[55vh] flex-col items-center justify-center text-center">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A37547]">
        Admin page
      </p>
      <h1 className="mt-3 text-3xl font-semibold">Page not found</h1>
      <p className="mt-2 text-sm text-[#8A8379]">
        The requested admin page does not exist.
      </p>
      <Link
        to="/admin"
        className="mt-6 rounded-xl bg-[#29251F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A37547]"
      >
        Back to dashboard
      </Link>
    </div>
  );
}