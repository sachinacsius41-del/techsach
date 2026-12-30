
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  RefreshCw,
  Pencil,
  Trash2,
  Eye,
  FileText,
  Globe,
  FileEdit,
  CalendarDays,
  LoaderCircle,
  BookOpen,
} from "lucide-react";
import adminService from "../services/adminService";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=85";

const formatDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Not published";

function BlogThumbnail({ blog, mobile = false }) {
  const [image, setImage] = useState(
    blog.coverImage?.trim() || FALLBACK_IMAGE
  );

  useEffect(() => {
    setImage(blog.coverImage?.trim() || FALLBACK_IMAGE);
  }, [blog.coverImage]);

  return (
    <div
      className={`shrink-0 overflow-hidden bg-[#F0EDE8] ${
        mobile
          ? "h-16 w-20 rounded-lg"
          : "h-12 w-16 rounded-md"
      }`}
    >
      <img
        src={image}
        alt={blog.title || "Blog cover"}
        loading="lazy"
        className="h-full w-full object-cover"
        onError={() => {
          if (image !== FALLBACK_IMAGE) {
            setImage(FALLBACK_IMAGE);
          }
        }}
      />
    </div>
  );
}

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState([]);

  const [stats, setStats] = useState({
    total: 0,
    published: 0,
    drafts: 0,
    featured: 0,
  });

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadBlogs = useCallback(
    async (showRefresh = false) => {
      if (showRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      try {
        const { data } = await adminService.getBlogs({
          search,
          status,
          limit: 100,
        });

        setBlogs(
          Array.isArray(data.blogs) ? data.blogs : []
        );

        setStats(
          data.stats || {
            total: 0,
            published: 0,
            drafts: 0,
            featured: 0,
          }
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load blog posts."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [search, status]
  );

  useEffect(() => {
    loadBlogs();
  }, [loadBlogs]);

  async function deletePost(blog) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${blog.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    setError("");

    try {
      await adminService.deleteBlog(blog._id);
      await loadBlogs(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete blog post."
      );
    }
  }

  function handleSearch(e) {
    e.preventDefault();
    setSearch(searchInput.trim());
  }

  return (
    <div className="space-y-6 pb-8">
      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A37547]">
            Content management
          </p>

          <h1 className="mt-1.5 text-2xl font-semibold text-[#29251F]">
            Blog posts
          </h1>

          <p className="mt-1 text-xs text-[#8A8379]">
            Create, edit and manage your articles.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => loadBlogs(true)}
            disabled={refreshing}
            className="inline-flex items-center gap-2 rounded-lg border border-[#EAE5DE] bg-white px-3 py-2.5 text-xs font-semibold text-[#6F685F] transition hover:border-[#C9B394] disabled:opacity-60"
          >
            <RefreshCw
              size={14}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <Link
            to="/admin/blogs/new"
            className="inline-flex items-center gap-2 rounded-lg bg-[#29251F] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#A37547]"
          >
            <Plus size={15} />
            New post
          </Link>
        </div>
      </div>

      {/* STATS */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[#EAE5DE] bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#968E83]">
              Total posts
            </span>
            <FileText size={17} className="text-[#A37547]" />
          </div>

          <p className="mt-3 text-2xl font-semibold text-[#29251F]">
            {stats.total}
          </p>
        </div>

        <div className="rounded-xl border border-[#EAE5DE] bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#968E83]">
              Published
            </span>
            <Globe size={17} className="text-emerald-600" />
          </div>

          <p className="mt-3 text-2xl font-semibold text-[#29251F]">
            {stats.published}
          </p>
        </div>

        <div className="rounded-xl border border-[#EAE5DE] bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#968E83]">
              Drafts
            </span>
            <FileEdit size={17} className="text-amber-600" />
          </div>

          <p className="mt-3 text-2xl font-semibold text-[#29251F]">
            {stats.drafts}
          </p>
        </div>
      </div>

      {/* FILTERS */}
      <div className="grid w-full grid-cols-1 gap-3 rounded-xl border border-[#EAE5DE] bg-white p-3 sm:grid-cols-[minmax(0,1fr)_220px]">
        <form
          onSubmit={handleSearch}
          className="flex h-11 w-full min-w-0 items-center gap-3 rounded-lg border border-[#EAE5DE] px-3 transition-colors focus-within:border-[#A37547]"
        >
          <Search
            size={16}
            className="shrink-0 text-[#A37547]"
          />

          <input
            type="text"
            value={searchInput}
            onChange={(e) =>
              setSearchInput(e.target.value)
            }
            placeholder="Search blog posts..."
            className="h-full w-full min-w-0 flex-1 border-0 bg-transparent text-sm text-[#39332C] outline-none ring-0 placeholder:text-[#A39B91] focus:border-0 focus:outline-none focus:ring-0"
          />

          <button
            type="submit"
            className="shrink-0 whitespace-nowrap text-xs font-semibold text-[#A37547] transition-colors hover:text-[#29231F]"
          >
            Search
          </button>
        </form>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="h-11 w-full min-w-0 rounded-lg border border-[#EAE5DE] bg-white px-3 text-sm text-[#504940] outline-none focus:border-[#A37547] focus:outline-none focus:ring-0"
        >
          <option value="all">All posts</option>
          <option value="published">Published</option>
          <option value="draft">Drafts</option>
        </select>
      </div>

      {/* ERROR */}
      {error && (
        <div className="rounded-lg border border-rose-100 bg-rose-50 px-4 py-3 text-xs text-rose-700">
          {error}
        </div>
      )}

      {/* POSTS */}
      <div className="overflow-hidden rounded-xl border border-[#EAE5DE] bg-white">
        {loading ? (
          <div className="flex min-h-52 items-center justify-center gap-2 text-xs text-[#8A8379]">
            <LoaderCircle
              size={16}
              className="animate-spin"
            />
            Loading posts...
          </div>
        ) : blogs.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <BookOpen
              size={30}
              className="mx-auto text-[#C9B394]"
            />

            <h3 className="mt-4 text-sm font-semibold text-[#39332C]">
              No blog posts found
            </h3>

            <p className="mt-1 text-xs text-[#968E83]">
              Create your first article to get started.
            </p>

            <Link
              to="/admin/blogs/new"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#29251F] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#A37547]"
            >
              <Plus size={14} />
              Create post
            </Link>
          </div>
        ) : (
          <>
            {/* DESKTOP */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[760px] text-left">
                <thead className="border-b border-[#EAE5DE] bg-[#FAF9F6]">
                  <tr>
                    {[
                      "Article",
                      "Category",
                      "Status",
                      "Date",
                      "Actions",
                    ].map((heading) => (
                      <th
                        key={heading}
                        className="px-4 py-3 text-[9px] font-bold uppercase tracking-wider text-[#968E83]"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#F0EDE8]">
                  {blogs.map((blog) => (
                    <tr
                      key={blog._id}
                      className="transition hover:bg-[#FAF9F6]"
                    >
                      <td className="px-4 py-3">
                        <div className="flex min-w-[230px] items-center gap-3">
                          <BlogThumbnail blog={blog} />

                          <div className="min-w-0">
                            <p className="line-clamp-1 text-xs font-semibold text-[#39332C]">
                              {blog.title}
                            </p>

                            <p className="mt-1 line-clamp-1 text-[10px] text-[#968E83]">
                              /blog/{blog.slug}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-3 text-xs text-[#6F685F]">
                        {blog.category || "General"}
                      </td>

                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2.5 py-1 text-[9px] font-bold ${
                            blog.published
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {blog.published
                            ? "Published"
                            : "Draft"}
                        </span>

                        {blog.featured && (
                          <span className="ml-1.5 text-[9px] font-semibold text-[#A37547]">
                            Featured
                          </span>
                        )}
                      </td>

                      <td className="whitespace-nowrap px-4 py-3 text-[10px] text-[#968E83]">
                        {formatDate(
                          blog.publishedAt || blog.updatedAt
                        )}
                      </td>

                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          {blog.published && (
                            <a
                              href={`/blog/${blog.slug}`}
                              target="_blank"
                              rel="noreferrer"
                              title="View post"
                              className="rounded-md p-2 text-[#8A8379] hover:bg-[#F0EDE8] hover:text-[#A37547]"
                            >
                              <Eye size={14} />
                            </a>
                          )}

                          <Link
                            to={`/admin/blogs/${blog._id}/edit`}
                            title="Edit post"
                            className="rounded-md p-2 text-[#8A8379] hover:bg-[#F0EDE8] hover:text-[#A37547]"
                          >
                            <Pencil size={14} />
                          </Link>

                          <button
                            type="button"
                            onClick={() => deletePost(blog)}
                            title="Delete post"
                            className="rounded-md p-2 text-[#8A8379] hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* MOBILE */}
            <div className="divide-y divide-[#F0EDE8] md:hidden">
              {blogs.map((blog) => (
                <div key={blog._id} className="p-4">
                  <div className="flex gap-3">
                    <BlogThumbnail
                      blog={blog}
                      mobile
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="line-clamp-2 text-xs font-semibold text-[#39332C]">
                        {blog.title}
                      </h3>

                      <p className="mt-1 text-[10px] text-[#968E83]">
                        {blog.category || "General"}
                      </p>

                      <span
                        className={`mt-2 inline-block rounded-full px-2 py-1 text-[9px] font-semibold ${
                          blog.published
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {blog.published
                          ? "Published"
                          : "Draft"}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] text-[#968E83]">
                      <CalendarDays
                        size={11}
                        className="mr-1 inline"
                      />
                      {formatDate(
                        blog.publishedAt || blog.updatedAt
                      )}
                    </span>

                    <div className="flex gap-1">
                      {blog.published && (
                        <a
                          href={`/blog/${blog.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          title="View post"
                          className="rounded-md p-2 text-[#8A8379] hover:bg-[#F0EDE8]"
                        >
                          <Eye size={14} />
                        </a>
                      )}

                      <Link
                        to={`/admin/blogs/${blog._id}/edit`}
                        title="Edit post"
                        className="rounded-md p-2 text-[#8A8379] hover:bg-[#F0EDE8]"
                      >
                        <Pencil size={14} />
                      </Link>

                      <button
                        type="button"
                        onClick={() => deletePost(blog)}
                        title="Delete post"
                        className="rounded-md p-2 text-rose-500 hover:bg-rose-50"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <p className="text-[10px] text-[#968E83]">
        Showing {blogs.length} posts in this result.
      </p>
    </div>
  );
}
