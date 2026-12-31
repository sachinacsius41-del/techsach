
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Tag,
  Clock3,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  UserRound,
  Sparkles,
  Code2,
  FileText,
  Layers3,
} from "lucide-react";
import api from "../services/api";

// =====================================
// HELPERS
// =====================================

const formatDate = (date) => {
  if (!date) return "";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const getReadingTime = (content = "") => {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
};

const getBlogsArray = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.blogs)) return data.blogs;
  if (Array.isArray(data?.posts)) return data.posts;
  return [];
};

// =====================================
// ANIMATIONS
// =====================================

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

// =====================================
// ARTICLE META
// =====================================

function ArticleMeta({ icon: Icon, children }) {
  if (!children) return null;

  return (
    <span className="inline-flex min-w-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#737B77] sm:text-[11px]">
      <Icon size={14} className="shrink-0 text-[#6425E8]" />
      <span className="break-words">{children}</span>
    </span>
  );
}

// =====================================
// IMAGE PLACEHOLDER
// =====================================

function ImagePlaceholder({ large = false }) {
  return (
    <div
      className={`flex w-full items-center justify-center bg-gradient-to-br from-[#F0ECFF] via-[#F7F5FA] to-[#E8F0EB] ${
        large ? "min-h-[240px] sm:min-h-[360px] lg:min-h-[440px]" : "h-full min-h-[68px]"
      }`}
    >
      <div className="flex flex-col items-center gap-3 text-[#6425E8]">
        <BookOpen size={large ? 42 : 22} strokeWidth={1.2} />
        {large && (
          <span className="text-xs font-semibold tracking-wide">
            Article Cover
          </span>
        )}
      </div>
    </div>
  );
}

// =====================================
// COVER IMAGE
// =====================================

function ArticleCover({ blog }) {
  const [failed, setFailed] = useState(false);

  if (!blog.coverImage || failed) {
    return (
      <div className="overflow-hidden rounded-2xl border border-[#E7EBE8] shadow-sm sm:rounded-3xl">
        <ImagePlaceholder large />
      </div>
    );
  }

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-[#E7EBE8] bg-[#F5F7F5] shadow-[0_20px_60px_rgba(23,26,26,0.08)] sm:rounded-3xl">
      <img
        src={blog.coverImage}
        alt={blog.title || "Article cover"}
        loading="eager"
        onError={() => setFailed(true)}
        className="max-h-[680px] min-h-[230px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.015] sm:min-h-[350px] lg:min-h-[450px]"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171A1A]/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </div>
  );
}

// =====================================
// LATEST BLOG CARD
// =====================================

function LatestBlogCard({ item }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Link
      to={`/blog/${item.slug}`}
      className="group flex min-w-0 items-start gap-3 rounded-xl transition duration-300 hover:bg-[#F8F9F8] sm:p-2"
    >
      <div className="h-[72px] w-[82px] shrink-0 overflow-hidden rounded-xl bg-[#F0ECFF]">
        {item.coverImage && !imageFailed ? (
          <img
            src={item.coverImage}
            alt={item.title || "Article thumbnail"}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[#6425E8]">
            <BookOpen size={23} strokeWidth={1.4} />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1 py-0.5">
        {item.category && (
          <span className="block truncate text-[9px] font-bold uppercase tracking-[0.13em] text-[#6425E8]">
            {item.category}
          </span>
        )}

        <h4 className="mt-1 line-clamp-2 text-xs font-bold leading-5 text-[#252A28] transition group-hover:text-[#6425E8] sm:text-sm">
          {item.title}
        </h4>

        <p className="mt-2 text-[10px] text-[#8A918D]">
          {formatDate(item.publishedAt || item.createdAt)}
        </p>
      </div>

      <ArrowUpRight
        size={15}
        className="mt-1 shrink-0 text-[#A3AAA6] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#6425E8]"
      />
    </Link>
  );
}

// =====================================
// SIDEBAR
// =====================================

function ArticleSidebar({ blog, readingTime, latestBlogs }) {
  return (
    <aside className="min-w-0 space-y-5 lg:sticky lg:top-28 lg:self-start">

      {/* ARTICLE INFORMATION */}

      <div className="rounded-2xl border border-[#E7EBE8] bg-white p-5 shadow-[0_12px_35px_rgba(23,26,26,0.035)] sm:rounded-3xl sm:p-6">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0ECFF] text-[#6425E8]">
            <BookOpen size={17} />
          </span>

          <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#6425E8]">
            Article Overview
          </p>
        </div>

        <h3 className="mt-5 text-xl font-bold tracking-tight text-[#171A1A]">
          Keep learning.
        </h3>

        <p className="mt-2 text-xs leading-7 text-[#737B77]">
          Practical insights, development tutorials and ideas to help you
          create better digital experiences.
        </p>

        <div className="my-5 h-px bg-[#E7EBE8]" />

        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <span className="text-xs text-[#858B89]">Category</span>
            <span className="max-w-[60%] text-right text-xs font-semibold text-[#252A28]">
              {blog.category || "General"}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-[#858B89]">Reading time</span>
            <span className="text-xs font-semibold text-[#252A28]">
              {readingTime} min
            </span>
          </div>

          <div className="flex items-start justify-between gap-3">
            <span className="text-xs text-[#858B89]">Author</span>
            <span className="max-w-[60%] break-words text-right text-xs font-semibold text-[#252A28]">
              {blog.author || "Sachin"}
            </span>
          </div>

          {blog.publishedAt && (
            <div className="flex items-start justify-between gap-3">
              <span className="text-xs text-[#858B89]">Published</span>
              <span className="max-w-[60%] text-right text-xs font-semibold text-[#252A28]">
                {formatDate(blog.publishedAt)}
              </span>
            </div>
          )}
        </div>

        <Link
          to="/blog"
          className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#171A1A] px-4 py-3 text-xs font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#6425E8]"
        >
          Explore All Articles
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* LATEST ARTICLES */}

      {latestBlogs.length > 0 && (
        <div className="rounded-2xl border border-[#E7EBE8] bg-white p-5 shadow-[0_12px_35px_rgba(23,26,26,0.035)] sm:rounded-3xl sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#6425E8]">
                The Journal
              </p>

              <h3 className="mt-2 text-xl font-bold text-[#171A1A]">
                Latest Posts
              </h3>
            </div>

            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0ECFF] text-[#6425E8]">
              <Sparkles size={17} />
            </span>
          </div>

          <div className="space-y-4">
            {latestBlogs.map((item) => (
              <LatestBlogCard
                key={item._id || item.slug}
                item={item}
              />
            ))}
          </div>

          <Link
            to="/blog"
            className="mt-6 inline-flex items-center gap-2 border-t border-[#E7EBE8] pt-5 text-[10px] font-bold uppercase tracking-[0.13em] text-[#6425E8] transition hover:text-[#D7263D]"
          >
            View all articles
            <ArrowRight size={13} />
          </Link>
        </div>
      )}
    </aside>
  );
}

// =====================================
// MARKDOWN COMPONENTS
// =====================================

const markdownComponents = {
  h1: ({ children }) => (
    <h1 className="mb-5 mt-12 text-3xl font-bold leading-tight tracking-tight text-[#171A1A] sm:text-4xl">
      {children}
    </h1>
  ),

  h2: ({ children }) => (
    <h2 className="mb-5 mt-12 scroll-mt-28 border-b border-[#E7EBE8] pb-3 text-2xl font-bold leading-tight tracking-tight text-[#171A1A] sm:text-3xl">
      {children}
    </h2>
  ),

  h3: ({ children }) => (
    <h3 className="mb-3 mt-9 text-xl font-bold leading-snug text-[#171A1A] sm:text-2xl">
      {children}
    </h3>
  ),

  h4: ({ children }) => (
    <h4 className="mb-3 mt-7 text-lg font-bold text-[#171A1A]">
      {children}
    </h4>
  ),

  p: ({ children }) => (
    <p className="mb-6 break-words text-[15px] leading-[1.9] text-[#505954] sm:text-base sm:leading-9">
      {children}
    </p>
  ),

  ul: ({ children }) => (
    <ul className="mb-7 list-disc space-y-3 pl-6 marker:text-[#6425E8]">
      {children}
    </ul>
  ),

  ol: ({ children }) => (
    <ol className="mb-7 list-decimal space-y-3 pl-6 marker:font-semibold marker:text-[#6425E8]">
      {children}
    </ol>
  ),

  li: ({ children }) => (
    <li className="break-words pl-1 text-[15px] leading-8 text-[#505954] sm:text-base sm:leading-9">
      {children}
    </li>
  ),

  blockquote: ({ children }) => (
    <blockquote className="my-8 rounded-r-2xl border-l-[3px] border-[#6425E8] bg-[#F5F3FC] px-5 py-5 sm:px-7 sm:py-6">
      <div className="text-[15px] leading-8 text-[#555D58] sm:text-base">
        {children}
      </div>
    </blockquote>
  ),

  a: ({ href, children }) => {
    const external = /^https?:\/\//i.test(href || "");

    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="break-words font-semibold text-[#6425E8] underline decoration-[#B7A1FF] underline-offset-4 transition hover:text-[#D7263D]"
      >
        {children}
      </a>
    );
  },

  pre: ({ children }) => (
    <pre className="my-8 max-w-full overflow-x-auto rounded-xl border border-[#303A38] bg-[#171A1A] p-4 text-[12px] leading-7 text-[#F7F9F7] shadow-lg sm:rounded-2xl sm:p-6 sm:text-[13px]">
      {children}
    </pre>
  ),

  code: ({ className, children, ...props }) => {
    const isBlock = Boolean(className);

    return isBlock ? (
      <code className={className} {...props}>
        {children}
      </code>
    ) : (
      <code className="break-words rounded-md bg-[#F0ECFF] px-1.5 py-1 text-[0.9em] font-medium text-[#6425E8]">
        {children}
      </code>
    );
  },

  table: ({ children }) => (
    <div className="my-8 max-w-full overflow-x-auto rounded-xl border border-[#E7EBE8]">
      <table className="w-full min-w-[480px] border-collapse text-left text-sm">
        {children}
      </table>
    </div>
  ),

  thead: ({ children }) => (
    <thead className="bg-[#F5F7F5]">{children}</thead>
  ),

  th: ({ children }) => (
    <th className="border-b border-[#E7EBE8] px-4 py-3 text-xs font-bold text-[#171A1A] sm:px-5">
      {children}
    </th>
  ),

  td: ({ children }) => (
    <td className="border-b border-[#E7EBE8] px-4 py-3 text-xs leading-6 text-[#505954] sm:px-5 sm:text-sm">
      {children}
    </td>
  ),

  hr: () => (
    <hr className="my-10 border-[#E7EBE8]" />
  ),

  img: ({ src, alt }) => (
    <img
      src={src}
      alt={alt || ""}
      loading="lazy"
      className="my-8 max-h-[550px] w-full rounded-xl border border-[#E7EBE8] object-cover sm:rounded-2xl"
    />
  ),

  strong: ({ children }) => (
    <strong className="font-bold text-[#252A28]">
      {children}
    </strong>
  ),
};

// =====================================
// LOADING SCREEN
// =====================================

function ArticleLoading() {
  return (
    <main className="min-h-screen bg-white px-5 pb-20 pt-32 sm:px-8 sm:pt-36">
      <div className="mx-auto max-w-5xl animate-pulse">
        <div className="h-3 w-24 rounded bg-[#E7EBE8]" />

        <div className="mt-12 flex gap-4">
          <div className="h-3 w-20 rounded bg-[#E7EBE8]" />
          <div className="h-3 w-24 rounded bg-[#E7EBE8]" />
          <div className="h-3 w-16 rounded bg-[#E7EBE8]" />
        </div>

        <div className="mt-8 h-12 max-w-3xl rounded-lg bg-[#E7EBE8]" />
        <div className="mt-4 h-12 max-w-2xl rounded-lg bg-[#E7EBE8]" />

        <div className="mt-7 h-5 max-w-2xl rounded bg-[#E7EBE8]" />
        <div className="mt-3 h-5 max-w-xl rounded bg-[#E7EBE8]" />

        <div className="mt-12 h-[280px] rounded-2xl bg-[#F1F2F0] sm:h-[420px]" />

        <div className="mt-12 space-y-4">
          <div className="h-4 w-full rounded bg-[#E7EBE8]" />
          <div className="h-4 w-[90%] rounded bg-[#E7EBE8]" />
          <div className="h-4 w-[75%] rounded bg-[#E7EBE8]" />
        </div>
      </div>
    </main>
  );
}

// =====================================
// ERROR SCREEN
// =====================================

function ArticleError({ error }) {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#F8F9F8] px-5 pb-16 pt-32 sm:pt-36">
      <div className="w-full max-w-md rounded-3xl border border-[#E7EBE8] bg-white p-7 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F0ECFF] text-[#6425E8]">
          <BookOpen size={29} strokeWidth={1.4} />
        </div>

        <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.2em] text-[#6425E8]">
          Article unavailable
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#171A1A]">
          Article not found.
        </h1>

        <p className="mt-4 text-sm leading-7 text-[#737B77]">
          {error || "This article may have been removed or is no longer available."}
        </p>

        <Link
          to="/blog"
          className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#171A1A] px-7 py-3 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#6425E8]"
        >
          <ArrowLeft size={15} />
          Back to Blog
        </Link>
      </div>
    </main>
  );
}

// =====================================
// PREVIOUS / NEXT NAVIGATION
// =====================================

function ArticleNavigation({ previousBlog, nextBlog }) {
  if (!previousBlog && !nextBlog) return null;

  return (
    <section className="border-y border-[#E7EBE8] bg-[#F7F8F6] px-4 py-14 sm:px-6 sm:py-16 md:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6425E8]">
            Keep exploring
          </span>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#171A1A] sm:text-3xl">
            More from the journal.
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {previousBlog ? (
            <Link
              to={`/blog/${previousBlog.slug}`}
              className="group flex min-h-[120px] min-w-0 items-center gap-3 rounded-2xl border border-[#E7EBE8] bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-[#B7A1FF] hover:shadow-lg sm:p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0ECFF] text-[#6425E8] transition group-hover:bg-[#171A1A] group-hover:text-white">
                <ChevronLeft size={19} />
              </span>

              <div className="min-w-0">
                <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#6425E8]">
                  Previous Article
                </span>

                <h3 className="mt-2 line-clamp-2 text-sm font-bold leading-6 text-[#171A1A] transition group-hover:text-[#6425E8] sm:text-base">
                  {previousBlog.title}
                </h3>
              </div>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextBlog && (
            <Link
              to={`/blog/${nextBlog.slug}`}
              className="group flex min-h-[120px] min-w-0 items-center justify-end gap-3 rounded-2xl border border-[#E7EBE8] bg-white p-4 text-right transition duration-300 hover:-translate-y-1 hover:border-[#B7A1FF] hover:shadow-lg sm:p-5"
            >
              <div className="min-w-0">
                <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#6425E8]">
                  Next Article
                </span>

                <h3 className="mt-2 line-clamp-2 text-sm font-bold leading-6 text-[#171A1A] transition group-hover:text-[#6425E8] sm:text-base">
                  {nextBlog.title}
                </h3>
              </div>

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0ECFF] text-[#6425E8] transition group-hover:bg-[#171A1A] group-hover:text-white">
                <ChevronRight size={19} />
              </span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

// =====================================
// MAIN BLOG DETAILS PAGE
// =====================================

export default function BlogDetails() {
  const { slug } = useParams();

  const [blog, setBlog] = useState(null);
  const [previousBlog, setPreviousBlog] = useState(null);
  const [nextBlog, setNextBlog] = useState(null);
  const [latestBlogs, setLatestBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadBlog() {
      setLoading(true);
      setError("");
      setBlog(null);
      setPreviousBlog(null);
      setNextBlog(null);
      setLatestBlogs([]);

      try {
        const articleResponse = await api.get(
          `/blogs/${encodeURIComponent(slug)}`
        );

        if (!active) return;

        const currentBlog =
          articleResponse.data.blog || articleResponse.data;

        if (!currentBlog || !currentBlog.slug) {
          throw new Error("Article not found.");
        }

        setBlog(currentBlog);

        // Load the published list independently.
        // An error here should not hide the current article.
        try {
          const listResponse = await api.get("/blogs", {
            params: {
              page: 1,
              limit: 50,
            },
          });

          if (!active) return;

          const blogs = getBlogsArray(listResponse.data);

          const currentIndex = blogs.findIndex(
            (item) => item.slug === currentBlog.slug
          );

          if (currentIndex !== -1) {
            // API returns newest posts first.
            setPreviousBlog(blogs[currentIndex + 1] || null);
            setNextBlog(blogs[currentIndex - 1] || null);
          }

          setLatestBlogs(
            blogs
              .filter((item) => item.slug !== currentBlog.slug)
              .slice(0, 3)
          );
        } catch (listError) {
          console.error("Unable to load latest posts:", listError);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load this article."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadBlog();

    return () => {
      active = false;
    };
  }, [slug]);

  // =====================================
  // LOADING / ERROR
  // =====================================

  if (loading) {
    return <ArticleLoading />;
  }

  if (error || !blog) {
    return <ArticleError error={error} />;
  }

  // =====================================
  // ARTICLE DATA
  // =====================================

  const tags = Array.isArray(blog.tags) ? blog.tags : [];
  const readingTime = getReadingTime(blog.content || "");

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#171A1A]">

      {/* =====================================
          ARTICLE HERO
      ===================================== */}

      <section className="relative overflow-hidden border-b border-[#E7EBE8] bg-[#F5F7F5] px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36 md:px-8 md:pb-24 lg:pt-40">

        {/* Background decoration */}

        <div className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rounded-full bg-[#B7A1FF]/15 blur-3xl sm:h-96 sm:w-96" />

        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-[#D7263D]/[0.055] blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          {/* Breadcrumb */}

          <nav
            aria-label="Breadcrumb"
            className="mb-9 flex flex-wrap items-center gap-2 text-[11px] font-medium text-[#858B89] sm:mb-12 sm:text-xs"
          >
            <Link
              to="/"
              className="transition hover:text-[#6425E8]"
            >
              Home
            </Link>

            <ChevronRight size={13} />

            <Link
              to="/blog"
              className="transition hover:text-[#6425E8]"
            >
              Blog
            </Link>

            <ChevronRight size={13} />

            <span className="max-w-[180px] truncate font-semibold text-[#171A1A] sm:max-w-[300px]">
              {blog.title}
            </span>
          </nav>

          <div className="max-w-5xl">

            {/* Back button */}

            <Link
              to="/blog"
              className="group mb-8 inline-flex items-center gap-2 rounded-full border border-[#E7EBE8] bg-white px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.13em] text-[#6425E8] shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#6425E8]/30 hover:text-[#171A1A] sm:mb-10 sm:text-[11px]"
            >
              <ArrowLeft
                size={14}
                className="transition-transform group-hover:-translate-x-1"
              />
              All Articles
            </Link>

            {/* Meta information */}

            <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              {blog.category && (
                <ArticleMeta icon={Tag}>
                  {blog.category}
                </ArticleMeta>
              )}

              {blog.publishedAt && (
                <ArticleMeta icon={CalendarDays}>
                  {formatDate(blog.publishedAt)}
                </ArticleMeta>
              )}

              {blog.author && (
                <ArticleMeta icon={UserRound}>
                  {blog.author}
                </ArticleMeta>
              )}

              <ArticleMeta icon={Clock3}>
                {readingTime} min read
              </ArticleMeta>
            </div>

            {/* Title */}

            <h1 className="max-w-5xl break-words text-[clamp(2.2rem,7.5vw,4.75rem)] font-bold leading-[1.12] tracking-[-0.045em] text-[#171A1A]">
              {blog.title}
            </h1>

            {/* Excerpt */}

            {blog.excerpt && (
              <p className="mt-6 max-w-3xl text-sm leading-7 text-[#69716D] sm:mt-7 sm:text-base sm:leading-8 lg:text-lg">
                {blog.excerpt}
              </p>
            )}

            <div className="mt-8 flex items-center gap-3">
              <span className="h-1 w-12 rounded-full bg-[#6425E8]" />
              <span className="h-1 w-3 rounded-full bg-[#D7263D]" />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          COVER IMAGE
      ===================================== */}

      {blog.coverImage && (
        <section className="relative z-10 mx-auto -mt-1 max-w-7xl px-4 pt-8 sm:px-6 sm:pt-12 md:px-8">
          <ArticleCover blog={blog} />
        </section>
      )}

      {/* =====================================
          ARTICLE CONTENT
      ===================================== */}

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 md:px-8 lg:py-20">

        <div className="grid min-w-0 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_310px] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_330px]">

          {/* MAIN ARTICLE */}

          <article className="min-w-0">

            {/* Article label */}

            <div className="mb-8 flex items-center gap-3 border-b border-[#E7EBE8] pb-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0ECFF] text-[#6425E8]">
                <FileText size={18} />
              </span>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#6425E8]">
                  The Article
                </p>

                <p className="mt-1 text-xs text-[#858B89]">
                  Insights and practical knowledge
                </p>
              </div>
            </div>

            {/* Markdown content */}

            <div className="blog-content min-w-0 max-w-4xl">
              {blog.content ? (
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={markdownComponents}
                >
                  {blog.content}
                </ReactMarkdown>
              ) : (
                <div className="rounded-2xl border border-[#E7EBE8] bg-[#F8F9F8] p-6 text-sm text-[#737B77]">
                  Article content is not available.
                </div>
              )}
            </div>

            {/* ARTICLE TAGS */}

            {tags.length > 0 && (
              <div className="mt-12 border-t border-[#E7EBE8] pt-8 sm:mt-16">
                <div className="mb-4 flex items-center gap-2">
                  <Layers3 size={15} className="text-[#6425E8]" />

                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#6425E8]">
                    Article Topics
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {tags.map((tag, index) => (
                    <span
                      key={`${tag}-${index}`}
                      className="max-w-full break-words rounded-full border border-[#E7EBE8] bg-white px-4 py-2 text-[11px] font-semibold text-[#68716C] transition duration-300 hover:border-[#6425E8]/40 hover:bg-[#F7F4FF] hover:text-[#6425E8] sm:text-xs"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* AUTHOR / END OF ARTICLE */}

            <div className="mt-12 rounded-2xl border border-[#E7EBE8] bg-[#F7F8F6] p-5 sm:mt-16 sm:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#003B36]/10 text-[#003B36]">
                  <UserRound size={20} />
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6425E8]">
                    Written By
                  </p>

                  <h3 className="mt-1 text-base font-bold text-[#171A1A]">
                    {blog.author || "Sachin"}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-[#737B77]">
                    Sharing ideas, development knowledge and practical
                    insights to help build better digital experiences.
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* SIDEBAR */}

          <ArticleSidebar
            blog={blog}
            readingTime={readingTime}
            latestBlogs={latestBlogs}
          />
        </div>
      </section>

      {/* =====================================
          PREVIOUS / NEXT
      ===================================== */}

      <ArticleNavigation
        previousBlog={previousBlog}
        nextBlog={nextBlog}
      />

      {/* =====================================
          BOTTOM CTA
      ===================================== */}

      <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 md:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#E7EBE8] bg-[#F5F7F5] px-5 py-12 sm:px-10 sm:py-16 lg:px-14">

          {/* Decoration */}

          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#B7A1FF]/15 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#D7263D]/[0.06] blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">

            <div className="max-w-2xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#6425E8] shadow-sm">
                <Code2 size={22} />
              </div>

              <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#6425E8]">
                Have a project in mind?
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#171A1A] sm:text-4xl lg:text-5xl">
                Let's build something meaningful.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#737B77] sm:text-base">
                Have an idea, need a website, or want to discuss a project?
                Let's connect and create something great together.
              </p>
            </div>

            <Link
              to="/contact"
              className="group inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-3 rounded-full bg-[#171A1A] px-7 py-4 text-xs font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#6425E8] hover:shadow-lg hover:shadow-[#6425E8]/15 sm:w-auto sm:text-sm"
            >
              Start a Conversation

              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
