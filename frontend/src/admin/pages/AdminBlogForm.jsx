
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  LoaderCircle,
  Image as ImageIcon,
  Eye,
  AlertCircle,
  FileText,
} from "lucide-react";
import adminService from "../services/adminService";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=85";

const initialForm = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  coverImage: "",
  category: "General",
  tags: "",
  author: "Sachin",
  published: false,
  featured: false,
  metaTitle: "",
  metaDescription: "",
};

const slugify = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export default function AdminBlogForm() {
  const { id } = useParams();
  const editing = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(editing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [autoSlug, setAutoSlug] = useState(!editing);

  useEffect(() => {
    if (!editing) {
      setLoading(false);
      return;
    }

    let mounted = true;

    async function loadPost() {
      try {
        const { data } = await adminService.getBlog(id);
        const blog = data.blog || data.item;

        if (!blog) {
          throw new Error("Blog post not found.");
        }

        if (!mounted) return;

        setForm({
          title: blog.title || "",
          slug: blog.slug || "",
          excerpt: blog.excerpt || "",
          content: blog.content || "",
          coverImage: blog.coverImage || "",
          category: blog.category || "General",
          tags: Array.isArray(blog.tags)
            ? blog.tags.join(", ")
            : "",
          author: blog.author || "Sachin",
          published: Boolean(blog.published),
          featured: Boolean(blog.featured),

          // Backend uses seoTitle and seoDescription.
          metaTitle: blog.seoTitle || "",
          metaDescription: blog.seoDescription || "",
        });
      } catch (err) {
        if (mounted) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load blog post."
          );
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadPost();

    return () => {
      mounted = false;
    };
  }, [editing, id]);

  function change(e) {
    const { name, value, type, checked } = e.target;

    setForm((current) => {
      const updated = {
        ...current,
        [name]: type === "checkbox" ? checked : value,
      };

      if (name === "title" && autoSlug) {
        updated.slug = slugify(value);
      }

      return updated;
    });
  }

  async function submit(e) {
    e.preventDefault();
    setError("");

    if (
      !form.title.trim() ||
      !form.excerpt.trim() ||
      !form.content.trim()
    ) {
      setError(
        "Title, excerpt and content are required."
      );
      return;
    }

    if (
      form.coverImage.trim() &&
      !/^https?:\/\/.+/i.test(form.coverImage.trim())
    ) {
      setError("Please enter a valid cover image URL.");
      return;
    }

    setSaving(true);

    const payload = {
      title: form.title.trim(),
      slug: form.slug.trim() || slugify(form.title),
      excerpt: form.excerpt.trim(),
      content: form.content.trim(),
      coverImage: form.coverImage.trim(),
      category: form.category.trim() || "General",

      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),

      author: form.author.trim() || "Sachin",
      published: form.published,
      featured: form.featured,

      // Correct backend SEO field names.
      seoTitle: form.metaTitle.trim(),
      seoDescription: form.metaDescription.trim(),
    };

    try {
      if (editing) {
        await adminService.updateBlog(id, payload);
      } else {
        await adminService.createBlog(payload);
      }

      navigate("/admin/blogs", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save blog post."
      );
    } finally {
      setSaving(false);
    }
  }

  const fieldClass =
    "mt-1.5 w-full rounded-lg border border-[#EAE5DE] bg-white px-3 py-2.5 text-xs text-[#39332C] outline-none placeholder:text-[#B3ACA2] focus:border-[#C9B394] focus:ring-0";

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-xs text-[#8A8379]">
        <LoaderCircle
          size={16}
          className="animate-spin"
        />
        Loading blog post...
      </div>
    );
  }

  return (
    <div className="max-w-5xl pb-8">
      <Link
        to="/admin/blogs"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8A8379] transition hover:text-[#A37547]"
      >
        <ArrowLeft size={14} />
        Back to blog posts
      </Link>

      <div className="mb-5 mt-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A37547]">
          Content management
        </p>

        <h1 className="mt-1.5 text-2xl font-semibold text-[#29251F]">
          {editing ? "Edit blog post" : "Create new post"}
        </h1>

        <p className="mt-1 text-xs text-[#8A8379]">
          Write, optimize and publish your article.
        </p>
      </div>

      {error && (
        <div className="mb-4 flex items-start gap-2 rounded-lg border border-rose-100 bg-rose-50 px-4 py-3 text-xs text-rose-700">
          <AlertCircle
            size={15}
            className="mt-0.5 shrink-0"
          />
          {error}
        </div>
      )}

      <form onSubmit={submit} className="space-y-4">
        {/* MAIN CONTENT */}
        <section className="rounded-xl border border-[#EAE5DE] bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-5 flex items-center gap-2">
            <FileText
              size={17}
              className="text-[#A37547]"
            />
            <h2 className="text-sm font-semibold text-[#39332C]">
              Post content
            </h2>
          </div>

          <div className="space-y-4">
            <label className="block text-xs font-semibold text-[#504940]">
              Post title *
              <input
                required
                name="title"
                value={form.title}
                onChange={change}
                className={fieldClass}
                placeholder="Enter an engaging blog title"
              />
            </label>

            <label className="block text-xs font-semibold text-[#504940]">
              URL slug
              <input
                name="slug"
                value={form.slug}
                onChange={(e) => {
                  setAutoSlug(false);
                  change(e);
                }}
                className={fieldClass}
                placeholder="your-blog-post-url"
              />

              <span className="mt-1 block text-[10px] font-normal text-[#968E83]">
                Public URL: /blog/
                {form.slug || "your-post-slug"}
              </span>
            </label>

            <label className="block text-xs font-semibold text-[#504940]">
              Short excerpt *
              <textarea
                required
                name="excerpt"
                rows={3}
                maxLength={500}
                value={form.excerpt}
                onChange={change}
                className={`${fieldClass} resize-y`}
                placeholder="A short introduction displayed on the blog listing..."
              />

              <span className="mt-1 block text-right text-[10px] font-normal text-[#968E83]">
                {form.excerpt.length}/500
              </span>
            </label>

            <label className="block text-xs font-semibold text-[#504940]">
              Full article content *
              <textarea
                required
                name="content"
                rows={18}
                value={form.content}
                onChange={change}
                className={`${fieldClass} resize-y leading-7`}
                placeholder={
                  "Write your complete article here...\n\nUse blank lines to separate paragraphs."
                }
              />

              <span className="mt-1 block text-[10px] font-normal text-[#968E83]">
                Paragraph breaks are preserved on the public article page.
              </span>
            </label>
          </div>
        </section>

        {/* FEATURED IMAGE */}
        <section className="rounded-xl border border-[#EAE5DE] bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <ImageIcon
              size={17}
              className="text-[#A37547]"
            />
            <h2 className="text-sm font-semibold text-[#39332C]">
              Featured image
            </h2>
          </div>

          <label className="block text-xs font-semibold text-[#504940]">
            Cover image URL
            <input
              type="url"
              name="coverImage"
              value={form.coverImage}
              onChange={change}
              className={fieldClass}
              placeholder="https://example.com/image.jpg"
            />
          </label>

          <div className="mt-3 overflow-hidden rounded-lg border border-[#EAE5DE] bg-[#F8F6F2]">
            <img
              src={form.coverImage.trim() || FALLBACK_IMAGE}
              alt="Blog cover preview"
              className="max-h-72 min-h-36 w-full object-cover"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
            />
          </div>

          <p className="mt-2 text-[10px] text-[#968E83]">
            Paste an image URL to preview your blog cover.
          </p>
        </section>

        {/* POST SETTINGS */}
        <section className="rounded-xl border border-[#EAE5DE] bg-white p-4 shadow-sm sm:p-5">
          <h2 className="mb-4 text-sm font-semibold text-[#39332C]">
            Post settings
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-semibold text-[#504940]">
              Category
              <input
                name="category"
                value={form.category}
                onChange={change}
                className={fieldClass}
                placeholder="Web Development"
              />
            </label>

            <label className="text-xs font-semibold text-[#504940]">
              Author
              <input
                name="author"
                value={form.author}
                onChange={change}
                className={fieldClass}
                placeholder="Author name"
              />
            </label>

            <label className="text-xs font-semibold text-[#504940] sm:col-span-2">
              Tags
              <input
                name="tags"
                value={form.tags}
                onChange={change}
                className={fieldClass}
                placeholder="React, Web Design, Development"
              />

              <span className="mt-1 block text-[10px] font-normal text-[#968E83]">
                Separate tags using commas.
              </span>
            </label>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-[#EAE5DE] bg-[#FAF9F6] px-3 py-3">
              <span>
                <span className="block text-xs font-semibold text-[#39332C]">
                  Publish post
                </span>

                <span className="mt-1 block text-[10px] text-[#968E83]">
                  Make this article visible on the website.
                </span>
              </span>

              <input
                type="checkbox"
                name="published"
                checked={form.published}
                onChange={change}
                className="h-4 w-4 accent-[#A37547]"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-[#EAE5DE] bg-[#FAF9F6] px-3 py-3">
              <span>
                <span className="block text-xs font-semibold text-[#39332C]">
                  Featured post
                </span>

                <span className="mt-1 block text-[10px] text-[#968E83]">
                  Give this article priority in listings.
                </span>
              </span>

              <input
                type="checkbox"
                name="featured"
                checked={form.featured}
                onChange={change}
                className="h-4 w-4 accent-[#A37547]"
              />
            </label>
          </div>
        </section>

        {/* SEO */}
        <section className="rounded-xl border border-[#EAE5DE] bg-white p-4 shadow-sm sm:p-5">
          <h2 className="mb-4 text-sm font-semibold text-[#39332C]">
            SEO settings
          </h2>

          <div className="space-y-4">
            <label className="block text-xs font-semibold text-[#504940]">
              Meta title
              <input
                name="metaTitle"
                value={form.metaTitle}
                onChange={change}
                className={fieldClass}
                placeholder="SEO title (optional)"
              />
            </label>

            <label className="block text-xs font-semibold text-[#504940]">
              Meta description
              <textarea
                name="metaDescription"
                rows={3}
                maxLength={300}
                value={form.metaDescription}
                onChange={change}
                className={`${fieldClass} resize-y`}
                placeholder="Search engine description..."
              />
            </label>
          </div>
        </section>

        {/* ACTIONS */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-[#29251F] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#A37547] disabled:opacity-60"
          >
            {saving ? (
              <LoaderCircle
                size={14}
                className="animate-spin"
              />
            ) : (
              <Save size={14} />
            )}

            {saving
              ? "Saving..."
              : editing
                ? "Save changes"
                : "Create post"}
          </button>

          <Link
            to="/admin/blogs"
            className="rounded-lg border border-[#EAE5DE] px-5 py-2.5 text-xs font-semibold text-[#6F685F] transition hover:bg-[#FAF8F5]"
          >
            Cancel
          </Link>

          {editing && form.published && form.slug && (
            <a
              href={`/blog/${form.slug}`}
              target="_blank"
              rel="noreferrer"
              className="ml-auto inline-flex items-center gap-2 text-xs font-semibold text-[#A37547] hover:underline"
            >
              <Eye size={14} />
              Preview post
            </a>
          )}
        </div>
      </form>
    </div>
  );
}
