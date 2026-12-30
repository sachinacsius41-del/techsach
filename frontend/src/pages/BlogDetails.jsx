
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
} from "lucide-react";
import api from "../services/api";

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

        setBlog(currentBlog);

        // Fetch published posts independently so a list failure
        // does not prevent the current article from displaying.
        try {
          const listResponse = await api.get("/blogs", {
            params: {
              page: 1,
              limit: 50,
            },
          });

          if (!active) return;

          const blogs = Array.isArray(listResponse.data)
            ? listResponse.data
            : listResponse.data.blogs ||
              listResponse.data.posts ||
              [];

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

  if (loading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-white">
        <div className="text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-[#E7EBE8] border-t-[#6425E8]" />
          <p className="mt-4 text-sm text-[#696F70]">
            Loading article...
          </p>
        </div>
      </main>
    );
  }

  if (error || !blog) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-white px-5">
        <div className="max-w-md text-center">
          <BookOpen
            size={38}
            className="mx-auto text-[#6425E8]"
            strokeWidth={1.3}
          />

          <h1 className="mt-5 text-3xl font-bold text-[#171A1A]">
            Article not found
          </h1>

          <p className="mt-3 text-sm leading-7 text-[#696F70]">
            {error || "This article may have been removed."}
          </p>

          <Link
            to="/blog"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#171A1A] px-6 py-3 text-xs font-semibold text-white transition hover:-translate-y-1 hover:bg-[#6425E8]"
          >
            <ArrowLeft size={15} />
            Back to Blog
          </Link>
        </div>
      </main>
    );
  }

  const tags = Array.isArray(blog.tags) ? blog.tags : [];
  const readingTime = getReadingTime(blog.content || "");

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#171A1A]">

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#E7EBE8] bg-[#F5F7F5]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#B7A1FF]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-[#D7263D]/[0.06] blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20 lg:py-24">

          <Link
            to="/blog"
            className="group mb-10 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#6425E8] transition hover:text-[#171A1A]"
          >
            <ArrowLeft
              size={15}
              className="transition-transform group-hover:-translate-x-1"
            />
            All Articles
          </Link>

          <div className="max-w-5xl">
            <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#696F70]">

              {blog.category && (
                <span className="flex items-center gap-2 text-[#6425E8]">
                  <Tag size={13} />
                  {blog.category}
                </span>
              )}

              {blog.publishedAt && (
                <span className="flex items-center gap-2">
                  <CalendarDays size={13} />
                  {formatDate(blog.publishedAt)}
                </span>
              )}

              {blog.author && (
                <span className="flex items-center gap-2">
                  <UserRound size={13} />
                  {blog.author}
                </span>
              )}

              <span className="flex items-center gap-2">
                <Clock3 size={13} />
                {readingTime} min read
              </span>
            </div>

            <h1 className="max-w-5xl text-4xl font-bold leading-[1.15] tracking-tight text-[#171A1A] sm:text-5xl md:text-6xl lg:text-7xl">
              {blog.title}
            </h1>

            {blog.excerpt && (
              <p className="mt-7 max-w-3xl text-sm leading-8 text-[#696F70] sm:text-base sm:leading-9">
                {blog.excerpt}
              </p>
            )}

            <div className="mt-9 h-1 w-20 rounded-full bg-[#6425E8]" />
          </div>
        </div>
      </section>

      {/* COVER IMAGE */}
      {blog.coverImage && (
        <section className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 md:pt-14">
          <div className="group relative overflow-hidden rounded-2xl border border-[#E7EBE8] bg-[#F5F7F5]">
            <img
              src={blog.coverImage}
              alt={blog.title}
              loading="eager"
              className="max-h-[650px] min-h-[240px] w-full object-cover transition duration-700 group-hover:scale-[1.015]"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
        </section>
      )}

      {/* ARTICLE CONTENT */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20">

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">

          {/* MAIN ARTICLE */}
          <article className="min-w-0">
            <div className="blog-content max-w-4xl text-[15px] leading-8 text-[#4D5552] sm:text-base sm:leading-9">

              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h1: ({ children }) => (
                    <h1 className="mb-5 mt-12 text-3xl font-bold leading-tight text-[#171A1A] sm:text-4xl">
                      {children}
                    </h1>
                  ),

                  h2: ({ children }) => (
                    <h2 className="mb-5 mt-12 border-b border-[#E7EBE8] pb-3 text-2xl font-bold leading-tight text-[#171A1A] sm:text-3xl">
                      {children}
                    </h2>
                  ),

                  h3: ({ children }) => (
                    <h3 className="mb-3 mt-9 text-xl font-bold text-[#171A1A]">
                      {children}
                    </h3>
                  ),

                  p: ({ children }) => (
                    <p className="mb-6">{children}</p>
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
                    <li className="pl-1">{children}</li>
                  ),

                  blockquote: ({ children }) => (
                    <blockquote className="my-9 rounded-r-xl border-l-[3px] border-[#6425E8] bg-[#F5F7F5] px-6 py-5 text-[#696F70]">
                      {children}
                    </blockquote>
                  ),

                  a: ({ href, children }) => (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#6425E8] underline decoration-[#B7A1FF] underline-offset-4 transition hover:text-[#D7263D]"
                    >
                      {children}
                    </a>
                  ),

                  pre: ({ children }) => (
                    <pre className="my-8 overflow-x-auto rounded-xl border border-[#303A38] bg-[#171A1A] p-5 text-[13px] leading-7 text-[#F7F9F7] shadow-lg sm:p-7">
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
                      <code className="rounded bg-[#F0ECFF] px-1.5 py-1 text-[0.9em] font-medium text-[#6425E8]">
                        {children}
                      </code>
                    );
                  },

                  table: ({ children }) => (
                    <div className="my-8 overflow-x-auto rounded-lg border border-[#E7EBE8]">
                      <table className="w-full border-collapse text-left text-sm">
                        {children}
                      </table>
                    </div>
                  ),

                  th: ({ children }) => (
                    <th className="border-b border-[#E7EBE8] bg-[#F5F7F5] px-4 py-3 font-semibold text-[#171A1A]">
                      {children}
                    </th>
                  ),

                  td: ({ children }) => (
                    <td className="border-b border-[#E7EBE8] px-4 py-3">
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
                      className="my-8 w-full rounded-xl"
                    />
                  ),
                }}
              >
                {blog.content || ""}
              </ReactMarkdown>
            </div>

            {/* TAGS */}
            {tags.length > 0 && (
              <div className="mt-14 border-t border-[#E7EBE8] pt-8">

                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#6425E8]">
                  Article Topics
                </p>

                <div className="flex flex-wrap gap-2">
                  {tags.map((tag, index) => (
                    <span
                      key={`${tag}-${index}`}
                      className="rounded-full border border-[#E7EBE8] bg-white px-4 py-2 text-xs font-medium text-[#696F70] transition hover:border-[#6425E8] hover:text-[#6425E8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* SIDEBAR */}
          <aside className="space-y-6 lg:pt-2">

            {/* ABOUT ARTICLE */}
            <div className="rounded-2xl border border-[#E7EBE8] bg-white p-6 shadow-[0_10px_35px_rgba(23,26,26,0.035)]">

              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#6425E8]">
                About this article
              </p>

              <h3 className="mt-3 text-xl font-bold text-[#171A1A]">
                Keep learning.
              </h3>

              <p className="mt-3 text-xs leading-7 text-[#696F70]">
                Practical insights, development tutorials and ideas to help you build better digital experiences.
              </p>

              <div className="my-6 h-px bg-[#E7EBE8]" />

              <div className="space-y-4 text-xs">

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#8A918D]">Category</span>
                  <span className="font-semibold text-[#171A1A]">
                    {blog.category || "General"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#8A918D]">Reading time</span>
                  <span className="font-semibold text-[#171A1A]">
                    {readingTime} minutes
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#8A918D]">Author</span>
                  <span className="font-semibold text-[#171A1A]">
                    {blog.author || "Sachin"}
                  </span>
                </div>
              </div>

              <Link
                to="/blog"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#171A1A] px-4 py-3 text-xs font-bold text-white transition hover:-translate-y-1 hover:bg-[#6425E8]"
              >
                Explore all articles
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* LATEST POSTS */}
            {latestBlogs.length > 0 && (
              <div className="rounded-2xl border border-[#E7EBE8] bg-white p-6 shadow-[0_10px_35px_rgba(23,26,26,0.035)]">

                <div className="mb-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#6425E8]">
                      From the journal
                    </p>

                    <h3 className="mt-2 text-xl font-bold text-[#171A1A]">
                      Latest Posts
                    </h3>
                  </div>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F0ECFF] text-[#6425E8]">
                    <Sparkles size={16} />
                  </span>
                </div>

                <div className="space-y-5">
                  {latestBlogs.map((item) => (
                    <Link
                      key={item._id || item.slug}
                      to={`/blog/${item.slug}`}
                      className="group flex items-start gap-3"
                    >
                      {item.coverImage ? (
                        <div className="h-[68px] w-[76px] shrink-0 overflow-hidden rounded-lg bg-[#F5F7F5]">
                          <img
                            src={item.coverImage}
                            alt={item.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />
                        </div>
                      ) : (
                        <div className="flex h-[68px] w-[76px] shrink-0 items-center justify-center rounded-lg bg-[#F0ECFF] text-[#6425E8]">
                          <BookOpen size={22} strokeWidth={1.4} />
                        </div>
                      )}

                      <div className="min-w-0">
                        {item.category && (
                          <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#6425E8]">
                            {item.category}
                          </span>
                        )}

                        <h4 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-[#171A1A] transition group-hover:text-[#6425E8]">
                          {item.title}
                        </h4>

                        <p className="mt-2 text-[10px] text-[#8A918D]">
                          {formatDate(item.publishedAt || item.createdAt)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>

                <Link
                  to="/blog"
                  className="mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#6425E8] transition hover:text-[#D7263D]"
                >
                  View all posts
                  <ArrowRight size={13} />
                </Link>
              </div>
            )}

          </aside>
        </div>
      </section>

      {/* COMPACT PREVIOUS / NEXT */}
      {(previousBlog || nextBlog) && (
        <section className="border-y border-[#E7EBE8] bg-[#F5F7F5]">
          <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 md:py-12">

            <div className="mb-6 text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#6425E8]">
                Continue reading
              </p>

              <h2 className="mt-2 text-2xl font-bold text-[#171A1A] sm:text-3xl">
                More from the journal
              </h2>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">

              {previousBlog ? (
                <Link
                  to={`/blog/${previousBlog.slug}`}
                  className="group flex min-h-[112px] items-center gap-3 rounded-xl border border-[#E7EBE8] bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-[#B7A1FF] hover:shadow-md sm:p-5"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F0ECFF] text-[#6425E8] transition group-hover:bg-[#171A1A] group-hover:text-white">
                    <ChevronLeft size={18} />
                  </div>

                  <div className="min-w-0">
                    <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#6425E8]">
                      Previous article
                    </span>

                    <h3 className="mt-1 line-clamp-2 text-base font-bold leading-snug text-[#171A1A] transition group-hover:text-[#6425E8]">
                      {previousBlog.title}
                    </h3>

                    <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-[#8A918D]">
                      Read article
                      <ArrowLeft size={11} />
                    </span>
                  </div>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}

              {nextBlog ? (
                <Link
                  to={`/blog/${nextBlog.slug}`}
                  className="group flex min-h-[112px] items-center justify-end gap-3 rounded-xl border border-[#E7EBE8] bg-white p-4 text-right transition duration-300 hover:-translate-y-1 hover:border-[#B7A1FF] hover:shadow-md sm:p-5"
                >
                  <div className="min-w-0">
                    <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#6425E8]">
                      Next article
                    </span>

                    <h3 className="mt-1 line-clamp-2 text-base font-bold leading-snug text-[#171A1A] transition group-hover:text-[#6425E8]">
                      {nextBlog.title}
                    </h3>

                    <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-[#8A918D]">
                      Read article
                      <ArrowRight size={11} />
                    </span>
                  </div>

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F0ECFF] text-[#6425E8] transition group-hover:bg-[#171A1A] group-hover:text-white">
                    <ChevronRight size={18} />
                  </div>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}

            </div>
          </div>
        </section>
      )}

      {/* BOTTOM CTA */}
      <section className="bg-[#F5F7F5] px-5 py-16 sm:px-8 md:py-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#E7EBE8] bg-white px-6 py-14 shadow-[0_15px_45px_rgba(23,26,26,0.04)] sm:px-12 sm:py-16">

          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#B7A1FF]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#D7263D]/[0.06] blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">

            <div className="max-w-2xl">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0ECFF] text-[#6425E8]">
                <Sparkles size={21} />
              </div>

              <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#6425E8]">
                Have a project in mind?
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-tight text-[#171A1A] sm:text-4xl lg:text-5xl">
                Let's build something meaningful.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#696F70] sm:text-base">
                Have an idea, need a website, or want to discuss a project?
                Let's connect and make it happen.
              </p>
            </div>

            <Link
              to="/contact"
              className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#171A1A] px-7 py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#6425E8] hover:shadow-lg hover:shadow-[#6425E8]/15"
            >
              Start a conversation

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
