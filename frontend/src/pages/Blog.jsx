
import { useEffect, useMemo, useState } from "react";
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

const CATEGORIES = [
  "All",
  "Web Development",
  "Backend Development",
  "JavaScript",
];

// =====================================
// THEME COLORS
// =====================================

const DEMO_IMAGES = [
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000&q=85",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1000&q=85",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&q=85",
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1000&q=85",
];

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
      transition={{ duration: 0.3 }}
      className="group overflow-hidden rounded-3xl border border-[#E7EBE8] bg-white transition duration-300 hover:-translate-y-2 hover:border-[#07564E]/30 hover:shadow-xl hover:shadow-[#003B36]/10"
    >
      <Link
        to={`/blog/${post.slug}`}
        className="relative block h-56 overflow-hidden bg-[#F5F7F5]"
      >
        <img
          src={image}
          alt={post.title || "Blog article"}
          loading="lazy"
          onError={handleImageError}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-[11px] font-bold text-[#003B36] shadow">
          {Array.isArray(post.category)
            ? post.category[0] || "Development"
            : post.category || "Development"}
        </span>
      </Link>

      <div className="p-6">
        <div className="mb-4 flex items-center gap-2 text-xs text-[#858B89]">
          <CalendarDays size={14} />
          {formatDate(post.publishedAt || post.createdAt)}
        </div>

        <Link to={`/blog/${post.slug}`}>
          <h2 className="line-clamp-2 text-xl font-extrabold leading-snug text-[#171A1A] transition hover:text-[#07564E]">
            {post.title}
          </h2>
        </Link>

        <p className="mt-3 line-clamp-3 text-sm leading-7 text-[#696F70]">
          {post.excerpt || "Explore this article and learn something new."}
        </p>

        {tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {tags.slice(0, 3).map((tag, i) => (
              <span
                key={`${tag}-${i}`}
                className="rounded-full bg-[#F5F7F5] px-3 py-1.5 text-[10px] font-semibold text-[#07564E]"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <Link
          to={`/blog/${post.slug}`}
          className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#003B36] transition-all hover:gap-3 hover:text-[#07564E]"
        >
          Read article
          <ArrowRight size={16} />
        </Link>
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

  // LOAD PUBLISHED BLOGS FROM DATABASE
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
        post.category,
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

  return (
    <main className="overflow-hidden bg-[#F5F7F5]">

      {/* HERO */}
      <section className="relative px-5 pb-20 pt-28 sm:px-8 lg:pb-28 lg:pt-36">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#003B36]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.12 },
              },
            }}
          >
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-[#E7EBE8] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#003B36]"
            >
              <BookOpen size={15} />
              TECHSACH Journal
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="mt-7 text-4xl font-extrabold leading-tight text-[#171A1A] sm:text-5xl lg:text-6xl"
            >
              Learn. Build.
              <span className="block text-[#003B36]">
                Keep growing.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-base leading-8 text-[#696F70]"
            >
              Practical tutorials, development guides and technology
              insights to help you become a better developer.
            </motion.p>

            <motion.a
              variants={fadeUp}
              href="#articles"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#003B36] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#003B36]/20 transition hover:-translate-y-1 hover:bg-[#07564E]"
            >
              Explore articles
              <ArrowRight size={17} />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl shadow-[#003B36]/10">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=90"
                alt="Developer working on a computer"
                className="h-[330px] w-full object-cover sm:h-[420px]"
              />
            </div>

            <div className="absolute -bottom-5 -left-3 rounded-2xl border border-[#E7EBE8] bg-white p-5 shadow-xl sm:-left-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F7F5] text-[#003B36]">
                  <Code2 size={22} />
                </div>

                <div>
                  <p className="text-xl font-extrabold text-[#171A1A]">
                    {blogs.length}
                  </p>
                  <p className="text-xs text-[#696F70]">
                    Published articles
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BLOG ARTICLES */}
      <section
        id="articles"
        className="px-5 py-20 sm:px-8 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#003B36]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#003B36]">
              <Sparkles size={14} />
              Our knowledge hub
            </span>

            <h2 className="mt-5 text-3xl font-extrabold text-[#171A1A] sm:text-4xl lg:text-5xl">
              Explore our latest{" "}
              <span className="text-[#003B36]">articles.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#696F70] sm:text-base">
              Discover useful articles across web development,
              backend engineering and JavaScript.
            </p>
          </motion.div>

          {/* SEARCH */}
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-14 flex-1 items-center gap-3 rounded-2xl border border-[#E7EBE8] bg-white px-5 shadow-sm">
              <Search size={19} className="shrink-0 text-[#003B36]" />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search articles..."
                className="h-full w-full border-0 bg-transparent text-sm text-[#171A1A] outline-none ring-0 placeholder:text-[#A0A5A2] focus:border-0 focus:outline-none focus:ring-0"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="text-[#858B89] transition hover:text-[#D7263D]"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            <p className="text-sm font-semibold text-[#696F70]">
              {loading
                ? "Loading..."
                : `${filteredBlogs.length} articles found`}
            </p>
          </div>

          {/* CATEGORY FILTERS */}
          <div className="mt-6 flex flex-wrap gap-3">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={normalize(category) === normalize(item)}
                className={`rounded-full border px-5 py-3 text-xs font-bold transition ${
                  normalize(category) === normalize(item)
                    ? "border-[#003B36] bg-[#003B36] text-white shadow-lg shadow-[#003B36]/15"
                    : "border-[#E7EBE8] bg-white text-[#696F70] hover:border-[#003B36] hover:text-[#003B36]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* BLOG RESULTS */}
          {loading ? (
            <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="overflow-hidden rounded-3xl bg-white"
                >
                  <div className="h-56 animate-pulse bg-[#E7EBE8]" />
                  <div className="space-y-4 p-6">
                    <div className="h-5 w-3/4 animate-pulse rounded bg-[#E7EBE8]" />
                    <div className="h-4 w-full animate-pulse rounded bg-[#E7EBE8]" />
                    <div className="h-4 w-1/2 animate-pulse rounded bg-[#E7EBE8]" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="mt-12 rounded-3xl border border-red-100 bg-white p-10 text-center">
              <p className="font-semibold text-[#D7263D]">
                {error}
              </p>
            </div>
          ) : filteredBlogs.length > 0 ? (
            <motion.div
              layout
              className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredBlogs.map((post, index) => (
                  <BlogCard
                    key={post._id || post.slug || index}
                    post={post}
                    index={index}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="mt-12 rounded-3xl border border-[#E7EBE8] bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#003B36]/10 text-[#003B36]">
                <Search size={27} />
              </div>

              <h3 className="mt-6 text-xl font-extrabold text-[#171A1A]">
                No articles found
              </h3>

              <p className="mt-3 text-sm text-[#696F70]">
                Try another category or search keyword.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-7 rounded-xl bg-[#003B36] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#07564E]"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#F5F7F5] px-5 py-16 sm:px-8 md:py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mx-auto max-w-7xl rounded-3xl border border-[#E7EBE8] bg-white px-6 py-14 text-center shadow-[0_15px_45px_rgba(23,26,26,0.04)] sm:px-12 sm:py-16"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#003B36]/10 text-[#003B36]">
            <Sparkles size={22} />
          </div>

          <h2 className="mt-6 text-3xl font-bold text-[#171A1A] sm:text-4xl">
            Let's Build Something Great.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#696F70] sm:text-base">
            From business websites and landing pages to e-commerce solutions
            and custom web applications, let's create a digital experience
            that represents your business.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#003B36] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#07564E]"
            >
              Get Started
              <ArrowUpRight size={17} />
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E7EBE8] px-7 py-4 text-sm font-bold text-[#171A1A] transition hover:border-[#003B36] hover:text-[#003B36]"
            >
              Our Services
              <ArrowRight size={17} />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
