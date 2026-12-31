
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Search,
  Code2,
  X,
  BookOpen,
  Sparkles,
  ChevronDown,
  Check,
  SlidersHorizontal,
} from "lucide-react";
import api from "../services/api";

// =====================================
// ANIMATIONS
// =====================================

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const CATEGORIES = [
  "All",
  "Web Development",
  "Backend Development",
  "JavaScript",
];

const DEMO_IMAGES = [
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000&q=85",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1000&q=85",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&q=85",
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1000&q=85",
];

// =====================================
// HELPERS
// =====================================

const normalize = (value) =>
  String(value ?? "").trim().toLowerCase();

const getPostTerms = (post) => {
  const terms = [];

  if (Array.isArray(post.category)) {
    terms.push(...post.category);
  } else if (post.category) {
    terms.push(post.category);
  }

  if (Array.isArray(post.tags)) {
    terms.push(...post.tags);
  } else if (typeof post.tags === "string") {
    terms.push(...post.tags.split(","));
  }

  return terms.map(normalize).filter(Boolean);
};

const formatDate = (value) => {
  if (!value) return "Recently published";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Recently published";
  }

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const getPostImage = (post, index) => {
  const image = post?.coverImage;

  if (typeof image === "string" && image.trim()) {
    return image.trim();
  }

  return DEMO_IMAGES[index % DEMO_IMAGES.length];
};

const getCategoryLabel = (category) => {
  if (Array.isArray(category)) {
    return category[0] || "Development";
  }

  return category || "Development";
};

// =====================================
// SECTION HEADING
// =====================================

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="mx-auto max-w-2xl text-center"
    >
      <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#07564E] sm:text-xs">
        <span className="h-1.5 w-1.5 rounded-full bg-[#A37547]" />
        {eyebrow}
      </span>

      <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[#171A1A] sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-sm leading-7 text-[#696F70] sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}

// =====================================
// PREMIUM CATEGORY DROPDOWN
// =====================================

function CategoryDropdown({ category, onChange, categories }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={dropdownRef} className="relative w-full sm:hidden">
      <label className="mb-2.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#07564E]">
        <SlidersHorizontal size={13} />
        Filter by category
      </label>

      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((previous) => !previous)}
        className={`flex min-h-[58px] w-full items-center justify-between gap-3 rounded-2xl border bg-white px-4 text-left shadow-[0_8px_25px_rgba(0,59,54,0.05)] transition-all duration-300 ${
          open
            ? "border-[#07564E]/50 shadow-[0_10px_30px_rgba(0,59,54,0.09)]"
            : "border-[#E7EBE8] hover:border-[#07564E]/35"
        }`}
      >
        <span className="flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5F7F5] text-[#07564E]">
            <BookOpen size={17} />
          </span>

          <span className="min-w-0">
            <span className="block text-[10px] font-medium text-[#858B89]">
              Selected category
            </span>
            <span className="mt-0.5 block truncate text-sm font-semibold text-[#003B36]">
              {category === "All" ? "All Articles" : category}
            </span>
          </span>
        </span>

        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5F7F5] text-[#07564E] transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        >
          <ChevronDown size={18} />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            role="listbox"
            aria-label="Article categories"
            className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-[#E7EBE8] bg-white p-2 shadow-[0_18px_45px_rgba(0,59,54,0.14)]"
          >
            {categories.map((item) => {
              const selected = normalize(category) === normalize(item);

              return (
                <button
                  key={item}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(item);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left text-sm transition-all duration-200 ${
                    selected
                      ? "bg-[#003B36] font-semibold text-white"
                      : "bg-white font-medium text-[#53615D] hover:bg-[#F5F7F5] hover:text-[#003B36]"
                  }`}
                >
                  <span>{item === "All" ? "All Articles" : item}</span>

                  {selected && <Check size={16} />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="text-[11px] text-[#858B89]">
          Browse articles by topic
        </span>

        <span className="rounded-full border border-[#003B36]/10 bg-[#003B36]/[0.04] px-3 py-1 text-[10px] font-bold text-[#003B36]">
          {categories.length - 1} Topics
        </span>
      </div>
    </div>
  );
}

// =====================================
// BLOG CARD
// =====================================

function BlogCard({ post, index }) {
  const [image, setImage] = useState(getPostImage(post, index));

  useEffect(() => {
    setImage(getPostImage(post, index));
  }, [post.coverImage, index]);

  const handleImageError = () => {
    const fallback = DEMO_IMAGES[index % DEMO_IMAGES.length];

    if (image !== fallback) {
      setImage(fallback);
    }
  };

  const tags = Array.isArray(post.tags)
    ? post.tags
    : typeof post.tags === "string"
      ? post.tags.split(",").map((tag) => tag.trim()).filter(Boolean)
      : [];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.35 }}
      className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#E7EBE8] bg-white transition duration-500 hover:-translate-y-1.5 hover:border-[#07564E]/30 hover:shadow-[0_20px_45px_rgba(0,59,54,0.09)] sm:rounded-3xl"
    >
      <Link
        to={`/blog/${post.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-[#E9EEEA]"
      >
        <img
          src={image}
          alt={post.title || "Blog article"}
          loading="lazy"
          onError={handleImageError}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#003B36]/20 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

        <span className="absolute left-3 top-3 max-w-[85%] truncate rounded-full border border-white/70 bg-white/95 px-3 py-1.5 text-[10px] font-bold text-[#003B36] shadow-sm backdrop-blur sm:left-5 sm:top-5 sm:px-4 sm:py-2 sm:text-[11px]">
          {getCategoryLabel(post.category)}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-2 text-[11px] text-[#858B89] sm:text-xs">
          <CalendarDays size={14} className="shrink-0 text-[#A37547]" />
          {formatDate(post.publishedAt || post.createdAt)}
        </div>

        <Link to={`/blog/${post.slug}`}>
          <h2 className="line-clamp-2 text-lg font-bold leading-snug text-[#171A1A] transition hover:text-[#07564E] sm:text-xl">
            {post.title}
          </h2>
        </Link>

        <p className="mt-3 line-clamp-3 text-xs leading-6 text-[#696F70] sm:text-sm sm:leading-7">
          {post.excerpt || "Explore this article and learn something new."}
        </p>

        {tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {tags.slice(0, 3).map((tag, i) => (
              <span
                key={`${tag}-${i}`}
                className="rounded-full border border-[#E7EBE8] bg-[#F5F7F5] px-3 py-1.5 text-[9px] font-semibold text-[#07564E] sm:text-[10px]"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-6">
          <div className="mb-4 border-t border-[#E7EBE8]" />

          <Link
            to={`/blog/${post.slug}`}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#003B36] transition-all hover:gap-3 hover:text-[#A37547] sm:text-sm"
          >
            Read article
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

// =====================================
// MAIN BLOG PAGE
// =====================================

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // LOAD PUBLISHED BLOGS
  useEffect(() => {
    let active = true;

    const loadBlogs = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/blogs", {
          params: {
            limit: 100,
            page: 1,
          },
        });

        if (!active) return;

        const data = response.data;

        const posts = Array.isArray(data)
          ? data
          : Array.isArray(data?.blogs)
            ? data.blogs
            : Array.isArray(data?.posts)
              ? data.posts
              : Array.isArray(data?.items)
                ? data.items
                : [];

        setBlogs(posts);
      } catch (err) {
        if (!active) return;

        setError(
          err.response?.data?.message ||
            "Unable to load blog posts. Please try again."
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    loadBlogs();

    return () => {
      active = false;
    };
  }, []);

  // FILTER POSTS
  const filteredBlogs = useMemo(() => {
    const query = normalize(search);
    const selectedCategory = normalize(category);

    return blogs.filter((post) => {
      const terms = getPostTerms(post);

      const matchesCategory =
        selectedCategory === "all" ||
        terms.includes(selectedCategory);

      const searchableText = [
        post.title,
        post.excerpt,
        ...(Array.isArray(post.category)
          ? post.category
          : [post.category]),
        ...(Array.isArray(post.tags) ? post.tags : []),
        ...(typeof post.tags === "string" ? [post.tags] : []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !query || searchableText.includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [blogs, search, category]);

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
  };

  const hasActiveFilters =
    search.trim().length > 0 || category !== "All";

  return (
    <main className="overflow-hidden bg-[#F5F7F5] text-[#171A1A]">

      {/* =====================================
          HERO
      ===================================== */}

      <section className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-36 lg:pb-28 lg:pt-36">
        <div className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full bg-[#003B36]/[0.08] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-[#A37547]/[0.09] blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-10 flex items-center gap-2 text-xs text-[#696F70] sm:mb-12 sm:text-sm">
            <Link to="/" className="transition hover:text-[#003B36]">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#003B36]">
              Blog
            </span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="relative z-10"
            >
              <motion.span
                variants={fadeUp}
                className="inline-flex items-center gap-2 rounded-full border border-[#003B36]/10 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#003B36] shadow-sm sm:text-xs"
              >
                <BookOpen size={15} className="text-[#A37547]" />
                TECHSACH Journal
              </motion.span>

              <motion.h1
                variants={fadeUp}
                className="mt-7 max-w-2xl text-[clamp(38px,9vw,48px)] font-semibold leading-[1.12] tracking-[-0.045em] text-[#171A1A] sm:text-5xl lg:text-[64px]"
              >
                Learn. Build.
                <span className="block text-[#003B36]">
                  Keep growing.
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 max-w-xl text-sm leading-7 text-[#696F70] sm:text-base sm:leading-8"
              >
                Practical tutorials, development guides and technology
                insights to help you become a better developer.
                Learn new skills, explore ideas and build with confidence.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-8 flex flex-col gap-3 min-[420px]:flex-row"
              >
                <a
                  href="#articles"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#003B36] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(0,59,54,0.16)] transition duration-300 hover:-translate-y-1 hover:bg-[#07564E]"
                >
                  Explore articles
                  <ArrowRight size={17} />
                </a>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#003B36]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#003B36] transition duration-300 hover:-translate-y-1 hover:border-[#A37547]/50 hover:text-[#A37547]"
                >
                  Get in touch
                  <ArrowUpRight size={17} />
                </Link>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="mt-10 flex items-center gap-5 border-t border-[#003B36]/10 pt-6 sm:mt-12 sm:gap-8 sm:pt-7"
              >
                <div className="min-w-0">
                  <p className="text-2xl font-semibold text-[#003B36] sm:text-3xl">
                    {blogs.length}
                  </p>
                  <p className="mt-1 text-[10px] text-[#696F70] sm:text-xs">
                    Published Articles
                  </p>
                </div>

                <div className="h-9 w-px shrink-0 bg-[#003B36]/15" />

                <div className="min-w-0">
                  <p className="text-2xl font-semibold text-[#003B36] sm:text-3xl">
                    {CATEGORIES.length - 1}
                  </p>
                  <p className="mt-1 text-[10px] text-[#696F70] sm:text-xs">
                    Knowledge Topics
                  </p>
                </div>

                <div className="h-9 w-px shrink-0 bg-[#003B36]/15" />

                <div className="min-w-0">
                  <p className="text-2xl font-semibold text-[#003B36] sm:text-3xl">
                    TECH
                  </p>
                  <p className="mt-1 text-[10px] text-[#696F70] sm:text-xs">
                    Learn & Grow
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* HERO IMAGE */}

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative mx-auto w-full max-w-[570px] lg:ml-auto"
            >
              <div className="absolute -right-4 -top-5 h-24 w-24 rounded-full border border-[#A37547]/25 sm:-right-7 sm:-top-7 sm:h-32 sm:w-32" />

              <div className="absolute -bottom-8 -left-6 h-32 w-32 rounded-full bg-[#A37547]/20 blur-3xl" />

              <div className="relative overflow-hidden rounded-[25px] border-[6px] border-white bg-white shadow-[0_25px_70px_rgba(0,59,54,0.13)] sm:rounded-[32px] sm:border-[8px]">
                <div className="relative aspect-[5/4] overflow-hidden bg-[#E7EBE8]">
                  <img
                    src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=90"
                    alt="Developer working on a computer"
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#003B36]/70 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/75 sm:text-[10px]">
                      TECHSACH Knowledge Hub
                    </span>

                    <h3 className="mt-2 text-xl font-semibold text-white sm:text-3xl">
                      Think. Create. Develop.
                    </h3>

                    <p className="mt-2 text-[11px] text-white/75 sm:text-sm">
                      Ideas and insights for modern developers.
                    </p>
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="absolute -bottom-6 -left-2 rounded-2xl border border-[#E7EBE8] bg-white p-3 shadow-xl sm:-bottom-7 sm:-left-7 sm:p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#003B36]/[0.07] text-[#003B36] sm:h-11 sm:w-11">
                    <Code2 size={20} />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#171A1A] sm:text-base">
                      Keep Learning
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#696F70] sm:text-xs">
                      Build better every day
                    </p>
                  </div>
                </div>
              </motion.div>

              <div className="absolute -right-1 top-6 flex items-center gap-2 rounded-xl border border-[#E7EBE8] bg-white px-3 py-2.5 shadow-lg sm:-right-5 sm:top-10 sm:px-4 sm:py-3">
                <Sparkles size={15} className="text-[#A37547]" />
                <span className="text-[10px] font-semibold text-[#003B36] sm:text-xs">
                  Developer Insights
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================
          BLOG ARTICLES
      ===================================== */}

      <section
        id="articles"
        className="scroll-mt-24 bg-white px-4 py-20 sm:px-8 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Our Knowledge Hub"
            title={
              <>
                Explore Our Latest{" "}
                <span className="text-[#003B36]">Articles.</span>
              </>
            }
            description="Discover useful articles across web development, backend engineering and JavaScript."
          />

          {/* SEARCH AND FILTER */}

          <div className="mt-10 rounded-[22px] border border-[#E7EBE8] bg-[#F8F9F7] p-3 sm:mt-12 sm:rounded-3xl sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

              {/* SEARCH INPUT */}

              <div className="group flex min-h-[54px] min-w-0 flex-1 items-center gap-3 rounded-2xl border border-[#E7EBE8] bg-white px-4 shadow-sm transition-all duration-300 focus-within:border-[#07564E]/50 focus-within:shadow-[0_5px_20px_rgba(0,59,54,0.07)] sm:min-h-[58px] sm:px-5">
                <Search
                  size={19}
                  className="shrink-0 text-[#07564E] transition group-focus-within:text-[#A37547]"
                />

                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search articles, topics or keywords..."
                  aria-label="Search blog articles"
                  className="h-full min-w-0 w-full border-0 bg-transparent py-3 text-[13px] text-[#171A1A] outline-none ring-0 placeholder:text-[#A0A5A2] focus:border-0 focus:outline-none focus:ring-0 focus-visible:outline-none sm:text-sm"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5F7F5] text-[#696F70] transition hover:bg-[#003B36]/10 hover:text-[#003B36]"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              {/* SEARCH RESULT COUNT */}

              <div className="flex items-center justify-between gap-3 px-1 sm:min-w-[145px] sm:flex-col sm:items-end sm:justify-center sm:px-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#858B89]">
                  Search results
                </span>

                <span className="text-sm font-bold text-[#003B36]">
                  {loading
                    ? "Loading..."
                    : `${filteredBlogs.length} ${
                        filteredBlogs.length === 1 ? "Article" : "Articles"
                      }`}
                </span>
              </div>
            </div>

            {/* MOBILE DROPDOWN */}

            <div className="mt-5 sm:hidden">
              <CategoryDropdown
                category={category}
                onChange={setCategory}
                categories={CATEGORIES}
              />
            </div>

            {/* DESKTOP CATEGORY FILTERS */}

            <div className="mt-5 hidden flex-wrap items-center gap-2 border-t border-[#E7EBE8] pt-5 sm:flex">
              <span className="mr-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#858B89]">
                <SlidersHorizontal size={13} />
                Categories
              </span>

              {CATEGORIES.map((item) => {
                const selected =
                  normalize(category) === normalize(item);

                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCategory(item)}
                    aria-pressed={selected}
                    className={`rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-300 ${
                      selected
                        ? "border-[#003B36] bg-[#003B36] text-white shadow-[0_5px_15px_rgba(0,59,54,0.13)]"
                        : "border-[#E7EBE8] bg-white text-[#696F70] hover:-translate-y-0.5 hover:border-[#07564E]/40 hover:bg-[#F5F7F5] hover:text-[#003B36]"
                    }`}
                  >
                    {item === "All" ? "All Articles" : item}
                  </button>
                );
              })}
            </div>

            {/* ACTIVE FILTER INFO */}

            {hasActiveFilters && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7EBE8] pt-4">
                <p className="text-[11px] text-[#696F70]">
                  Showing filtered results
                  {category !== "All" ? ` in ${category}` : ""}
                  {search.trim() ? ` for "${search.trim()}"` : ""}
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#A37547] transition hover:text-[#003B36]"
                >
                  <X size={13} />
                  Clear filters
                </button>
              </div>
            )}
          </div>

          {/* =====================================
              BLOG RESULTS
          ===================================== */}

          {loading ? (
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="overflow-hidden rounded-[22px] border border-[#E7EBE8] bg-white"
                >
                  <div className="aspect-[16/10] animate-pulse bg-[#E7EBE8]" />

                  <div className="space-y-4 p-5">
                    <div className="h-3 w-1/3 animate-pulse rounded bg-[#E7EBE8]" />
                    <div className="h-5 w-3/4 animate-pulse rounded bg-[#E7EBE8]" />
                    <div className="h-4 w-full animate-pulse rounded bg-[#E7EBE8]" />
                    <div className="h-4 w-1/2 animate-pulse rounded bg-[#E7EBE8]" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="mt-10 rounded-3xl border border-[#D7263D]/15 bg-[#FFF9F8] px-6 py-14 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D7263D]/10 text-[#D7263D]">
                <X size={24} />
              </div>

              <p className="mt-5 text-sm font-semibold text-[#D7263D]">
                {error}
              </p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-6 rounded-full bg-[#003B36] px-6 py-3 text-xs font-bold text-white transition hover:bg-[#07564E]"
              >
                Try Again
              </button>
            </div>
          ) : filteredBlogs.length > 0 ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${category}-${search}`}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: 10 }}
                variants={stagger}
                className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3"
              >
                {filteredBlogs.map((post, index) => (
                  <BlogCard
                    key={post._id || post.slug || index}
                    post={post}
                    index={index}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          ) : (
            <div className="mt-10 rounded-[25px] border border-dashed border-[#D8DED9] bg-[#F8F9F7] px-5 py-16 text-center sm:py-20">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#003B36]/[0.07] text-[#003B36]">
                <Search size={26} />
              </div>

              <h3 className="mt-6 text-xl font-semibold text-[#171A1A]">
                No articles found
              </h3>

              <p className="mx-auto mt-3 max-w-md text-xs leading-6 text-[#696F70] sm:text-sm">
                We couldn't find any articles matching your search.
                Try another keyword or choose a different category.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#003B36] px-6 py-3 text-xs font-bold text-white shadow-lg shadow-[#003B36]/10 transition hover:-translate-y-0.5 hover:bg-[#07564E]"
              >
                Clear filters
                <ArrowRight size={15} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =====================================
          FINAL CTA
      ===================================== */}

      <section className="bg-[#F5F7F5] px-4 py-16 sm:px-8 sm:py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[25px] border border-[#E7EBE8] bg-white px-5 py-14 text-center shadow-[0_15px_45px_rgba(0,59,54,0.04)] sm:rounded-[30px] sm:px-12 sm:py-16"
        >
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#A37547]/[0.10] blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#003B36]/[0.07] blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#003B36]/[0.07] text-[#003B36]">
              <Sparkles size={22} />
            </div>

            <span className="mt-5 inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-[#07564E] sm:text-xs">
              Have a project in mind?
            </span>

            <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#171A1A] sm:text-4xl lg:text-5xl">
              Let's Build Something
              <span className="block text-[#003B36]">
                Great Together.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#696F70] sm:text-base">
              From business websites and landing pages to e-commerce solutions
              and custom web applications, let's create a digital experience
              that represents your business.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 min-[420px]:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#003B36] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#003B36]/15 transition hover:-translate-y-1 hover:bg-[#07564E]"
              >
                Get Started
                <ArrowUpRight size={17} />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#003B36]/15 bg-white px-7 py-3.5 text-sm font-bold text-[#003B36] transition hover:-translate-y-1 hover:border-[#A37547]/50 hover:text-[#A37547]"
              >
                Our Services
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
