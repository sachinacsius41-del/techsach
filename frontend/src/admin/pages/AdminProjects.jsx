
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  ExternalLink,
  RefreshCw,
  Image as ImageIcon,
  FolderOpen,
} from "lucide-react";
import adminService from "../services/adminService";

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadProjects() {
    setLoading(true);
    setError("");

    try {
      const { data } = await adminService.getProjects({
        limit: 100,
        search,
      });
      setProjects(data.items || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load projects.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(loadProjects, 300);
    return () => clearTimeout(timer);
  }, [search]);

  async function deleteProject(id) {
    if (!window.confirm("Are you sure you want to delete this project?")) {
      return;
    }

    try {
      await adminService.deleteProject(id);
      setProjects((current) => current.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete project.");
    }
  }

  const filteredProjects = projects.filter((project) => {
    if (filter === "published") return project.published;
    if (filter === "draft") return !project.published;
    return true;
  });

  const filters = [
    { label: "All", value: "all", count: projects.length },
    {
      label: "Published",
      value: "published",
      count: projects.filter((p) => p.published).length,
    },
    {
      label: "Drafts",
      value: "draft",
      count: projects.filter((p) => !p.published).length,
    },
  ];

  return (
    <div className="pb-8">
      {/* HEADER */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A37547]">
            Portfolio management
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold text-[#29251F]">
            Projects
          </h1>
          <p className="mt-1 text-xs text-[#8A8379]">
            Manage and organize your portfolio projects.
          </p>
        </div>

        <Link
          to="/admin/projects/new"
          className="inline-flex items-center gap-2 rounded-lg bg-[#29251F] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#A37547]"
        >
          <Plus size={16} />
          Add project
        </Link>
      </div>

      {/* SEARCH AND FILTERS */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex h-10 w-full max-w-sm items-center gap-2.5 rounded-lg border border-[#EAE5DE] bg-white px-3 focus-within:border-[#C9B394]">
          <Search size={16} className="shrink-0 text-[#A39B91]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="w-full border-0 bg-transparent text-xs text-[#39332C] outline-none placeholder:text-[#A39B91] focus:border-0 focus:outline-none focus:ring-0"
          />
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-[#EAE5DE] bg-white p-1">
          {filters.map((item) => (
            <button
              key={item.value}
              onClick={() => setFilter(item.value)}
              className={`rounded-md px-3 py-1.5 text-[11px] font-semibold transition ${
                filter === item.value
                  ? "bg-[#29251F] text-white"
                  : "text-[#82796E] hover:bg-[#F7F4EF]"
              }`}
            >
              {item.label}
              <span className="ml-1.5 opacity-70">{item.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="mb-5 rounded-lg border border-rose-100 bg-rose-50 px-4 py-3 text-xs text-rose-700">
          {error}
        </div>
      )}

      {/* PROJECT GRID */}
      {loading ? (
        <div className="rounded-xl border border-[#EAE5DE] bg-white p-12 text-center text-xs text-[#8A8379]">
          Loading projects...
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#DDD5CA] bg-white px-5 py-16 text-center">
          <FolderOpen
            size={30}
            className="mx-auto mb-3 text-[#B9AD9F]"
          />
          <p className="text-sm font-semibold text-[#39332C]">
            No projects found
          </p>
          <p className="mt-1 text-xs text-[#999187]">
            Try another search or add a new project.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {filteredProjects.map((project) => (
            <article
              key={project._id}
              className="group overflow-hidden rounded-xl border border-[#EAE5DE] bg-white transition duration-200 hover:-translate-y-0.5 hover:border-[#D5C5B1] hover:shadow-md"
            >
              {/* IMAGE */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#F3F0EB]">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-2 text-[#B0A598]">
                    <ImageIcon size={28} strokeWidth={1.4} />
                    <span className="text-[10px]">No image uploaded</span>
                  </div>
                )}

                <div className="absolute left-2.5 top-2.5 flex flex-wrap gap-1.5">
                  <span
                    className={`rounded-md px-2 py-1 text-[9px] font-bold shadow-sm ${
                      project.published
                        ? "bg-white text-emerald-700"
                        : "bg-white text-amber-700"
                    }`}
                  >
                    {project.published ? "PUBLISHED" : "DRAFT"}
                  </span>

                  {project.featured && (
                    <span className="rounded-md bg-[#A37547] px-2 py-1 text-[9px] font-bold text-white shadow-sm">
                      FEATURED
                    </span>
                  )}
                </div>
              </div>

              {/* DETAILS */}
              <div className="p-3.5">
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-[#A37547]">
                  {project.category || "General"}
                </p>

                <h2 className="line-clamp-1 text-sm font-semibold text-[#39332C]">
                  {project.title}
                </h2>

                <p className="mt-1.5 line-clamp-2 min-h-[32px] text-[11px] leading-4 text-[#948B80]">
                  {project.description || "No description added."}
                </p>

                {/* ACTIONS */}
                <div className="mt-3 flex items-center justify-between border-t border-[#F0EDE8] pt-3">
                  <div className="flex items-center gap-1.5">
                    {project.projectUrl && (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Open project website"
                        title="Visit website"
                        className="rounded-md border border-[#EAE5DE] p-2 text-[#847A6E] transition hover:border-[#C9B394] hover:bg-[#F8F5F0] hover:text-[#A37547]"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}

                    <Link
                      to={`/admin/projects/${project._id}/edit`}
                      aria-label="Edit project"
                      title="Edit project"
                      className="rounded-md border border-[#EAE5DE] p-2 text-[#847A6E] transition hover:border-[#C9B394] hover:bg-[#F8F5F0] hover:text-[#A37547]"
                    >
                      <Pencil size={14} />
                    </Link>

                    <button
                      onClick={() => deleteProject(project._id)}
                      aria-label="Delete project"
                      title="Delete project"
                      className="rounded-md border border-rose-100 p-2 text-rose-500 transition hover:bg-rose-50"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <span className="text-[10px] text-[#A39B91]">
                    #{project.displayOrder ?? 0}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* REFRESH */}
      <button
        onClick={loadProjects}
        disabled={loading}
        className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold text-[#8A8379] transition hover:text-[#A37547] disabled:opacity-50"
      >
        <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
        Refresh projects
      </button>
    </div>
  );
}
