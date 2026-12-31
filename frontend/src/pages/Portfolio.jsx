
import { useEffect, useMemo, useState } from "react";
import contactService from "../services/contactService";
import projectService from "../services/projectService";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  ExternalLink,
  BriefcaseBusiness,
  Send,
  Sparkles,
  CheckCircle2,
  Code2,
  Globe2,
  RefreshCw,
} from "lucide-react";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  service: "",
  message: "",
};

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const fallbackImage =
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1100&q=85";

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="max-w-2xl"
    >
      <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#07564E] sm:text-xs">
        <span className="h-1.5 w-1.5 rounded-full bg-[#D7263D]" />
        {eyebrow}
      </span>

      <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-[#171A1A] sm:text-3xl lg:text-[40px]">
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

export default function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [form, setForm] = useState(initialForm);
  const [submitState, setSubmitState] = useState({
    loading: false,
    message: "",
    error: false,
  });

  useEffect(() => {
    let mounted = true;

    const loadProjects = async () => {
      try {
        setLoading(true);
        setLoadError("");

        const data = await projectService.getProjects();

        if (mounted) {
          setProjects(Array.isArray(data.items) ? data.items : []);
        }
      } catch (error) {
        if (mounted) {
          setLoadError(
            error.message || "Unable to load projects. Please try again."
          );
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadProjects();

    return () => {
      mounted = false;
    };
  }, []);

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(
        projects
          .map((project) => project.category?.trim())
          .filter(Boolean)
      ),
    ];

    return ["All Projects", ...uniqueCategories];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All Projects") return projects;

    return projects.filter(
      (project) => project.category === activeCategory
    );
  }, [projects, activeCategory]);

  const handleChange = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSubmitState({
      loading: true,
      message: "",
      error: false,
    });

    try {
      const { data } = await contactService.submit({ ...form });

      setSubmitState({
        loading: false,
        message:
          data.message || "Your enquiry has been sent successfully.",
        error: false,
      });

      setForm(initialForm);
    } catch (error) {
      setSubmitState({
        loading: false,
        message:
          error.response?.data?.message ||
          "Unable to send your enquiry. Please try again.",
        error: true,
      });
    }
  };

  const featuredCount = projects.filter(
    (project) => project.featured
  ).length;

  return (
    <div className="overflow-hidden bg-white text-[#171A1A]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#F5F7F5] px-5 pb-20 pt-28 sm:px-8 md:pb-28 md:pt-36">
        <div className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-[#D9C8AE]/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-[#D7263D]/[0.06] blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-12 flex items-center gap-2 text-xs text-[#696F70] sm:text-sm">
            <Link to="/" className="transition hover:text-[#003B36]">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#003B36]">
              Portfolio
            </span>
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-12">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="relative z-10"
            >
              <motion.div variants={fadeUp}>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#003B36]/10 bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#07564E] shadow-sm sm:text-xs">
                  <Sparkles size={14} />
                  My Work & Projects
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="mt-7 max-w-2xl text-[42px] font-semibold leading-[1.12] tracking-[-0.045em] text-[#171A1A] sm:text-5xl lg:text-[64px]"
              >
                Crafting Digital
                <span className="block text-[#003B36]">
                  Experiences That
                </span>
                <span className="block">Make an Impact.</span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 max-w-xl text-sm leading-8 text-[#696F70] sm:text-base"
              >
                Explore a collection of website projects built with
                creative thinking, modern technology and thoughtful
                design. Every project is focused on delivering a
                better online experience.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-9 flex flex-wrap gap-3"
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 rounded-full bg-[#003B36] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#07564E]"
                >
                  Start Your Project
                  <ArrowUpRight size={17} />
                </Link>

                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full border border-[#003B36]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#003B36] transition hover:-translate-y-1 hover:border-[#003B36]/40"
                >
                  Explore Work
                  <ArrowRight size={16} />
                </a>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="mt-12 flex flex-wrap items-center gap-7 border-t border-[#E7EBE8] pt-7"
              >
                <div>
                  <p className="text-2xl font-semibold text-[#003B36]">
                    {projects.length}+
                  </p>
                  <p className="mt-1 text-xs text-[#696F70]">
                    Published Projects
                  </p>
                </div>

                <div className="h-9 w-px bg-[#E7EBE8]" />

                <div>
                  <p className="text-2xl font-semibold text-[#003B36]">
                    {featuredCount}
                  </p>
                  <p className="mt-1 text-xs text-[#696F70]">
                    Featured Projects
                  </p>
                </div>

                <div className="h-9 w-px bg-[#E7EBE8]" />

                <div>
                  <p className="text-2xl font-semibold text-[#003B36]">
                    Responsive
                  </p>
                  <p className="mt-1 text-xs text-[#696F70]">
                    Across Devices
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* HERO IMAGE */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative mx-auto w-full max-w-[570px] lg:ml-auto"
            >
              <div className="absolute -right-5 -top-8 h-28 w-28 rounded-full border border-[#A37547]/20" />

              <div className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full bg-[#D9C8AE]/30 blur-2xl" />

              <div className="relative overflow-hidden rounded-[30px] border-[7px] border-white bg-white shadow-[0_25px_70px_rgba(0,59,54,0.13)]">
                <div className="relative aspect-[5/4] overflow-hidden bg-[#E7EBE8]">
                  <img
                    src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1400&q=90"
                    alt="Modern website design displayed on a desktop workspace"
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#003B36]/65 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/75">
                      Creative Development
                    </span>
                    <h3 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
                      Design. Develop. Deliver.
                    </h3>
                    <p className="mt-2 text-xs text-white/75 sm:text-sm">
                      Creating meaningful digital experiences.
                    </p>
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute -bottom-9 -left-3 w-[48%] overflow-hidden rounded-2xl border-4 border-white bg-white shadow-[0_15px_45px_rgba(0,0,0,0.12)] sm:-left-8"
              >
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=85"
                  alt="Website project preview"
                  className="aspect-[5/3] w-full object-cover"
                />
                <div className="p-3 sm:p-4">
                  <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#07564E]">
                    Featured Design
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#171A1A] sm:text-sm">
                    Business Website
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="absolute -right-2 top-8 flex items-center gap-3 rounded-2xl border border-[#E7EBE8] bg-white p-3 shadow-xl sm:-right-7 sm:p-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#003B36]/10 text-[#003B36]">
                  <Code2 size={20} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#171A1A]">
                    Modern Development
                  </p>
                  <p className="mt-1 text-[10px] text-[#696F70]">
                    React & WordPress
                  </p>
                </div>
              </motion.div>

              <div className="absolute -bottom-7 right-2 flex items-center gap-2 rounded-xl border border-[#E7EBE8] bg-white px-3 py-3 shadow-lg sm:right-4">
                <CheckCircle2 size={17} className="text-[#07564E]" />
                <span className="text-[10px] font-semibold text-[#171A1A] sm:text-xs">
                  Quality Focused
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="scroll-mt-20 bg-white px-5 py-20 sm:px-8 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Selected Work"
              title="A Collection of Digital Experiences"
              description="From business websites to creative platforms, explore projects built to give brands a professional online presence."
            />

            <div className="flex w-fit items-center gap-3 rounded-2xl border border-[#E7EBE8] bg-[#F5F7F5] px-5 py-3">
              <BriefcaseBusiness size={19} className="text-[#07564E]" />
              <div>
                <p className="text-lg font-semibold text-[#003B36]">
                  {filteredProjects.length}
                </p>
                <p className="text-[10px] text-[#696F70]">
                  Showing Projects
                </p>
              </div>
            </div>
          </div>

          {/* CATEGORY FILTERS */}
          {!loading && projects.length > 0 && (
            <div className="mt-8 border-b border-[#E7EBE8] pb-6">
              {/* MOBILE CUSTOM DROPDOWN */}
              <div className="relative sm:hidden">
                <label
                  htmlFor="project-category"
                  className="mb-2.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#07564E]"
                >
                  Explore by Category
                </label>

                <button
                  id="project-category"
                  type="button"
                  aria-expanded={categoryOpen}
                  aria-haspopup="listbox"
                  onClick={() =>
                    setCategoryOpen((previous) => !previous)
                  }
                  className={`flex w-full items-center justify-between rounded-2xl border bg-white px-5 py-4 text-left shadow-[0_5px_20px_rgba(0,59,54,0.05)] outline-none transition-all duration-300 ${
                    categoryOpen
                      ? "border-[#07564E] shadow-[0_8px_25px_rgba(0,59,54,0.09)]"
                      : "border-[#003B36]/15 hover:border-[#07564E]/40"
                  }`}
                >
                  <span className="text-sm font-semibold text-[#003B36]">
                    {activeCategory}
                  </span>

                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5F7F5] text-[#07564E] transition-transform duration-300 ${
                      categoryOpen ? "rotate-180" : ""
                    }`}
                  >
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </button>

                <AnimatePresence>
                  {categoryOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      role="listbox"
                      aria-label="Project categories"
                      className="absolute left-0 right-0 z-30 mt-2 max-h-64 overflow-y-auto rounded-2xl border border-[#E7EBE8] bg-white p-2 shadow-[0_15px_40px_rgba(0,59,54,0.12)]"
                    >
                      {categories.map((category) => {
                        const isActive = activeCategory === category;

                        return (
                          <button
                            key={category}
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            onClick={() => {
                              setActiveCategory(category);
                              setCategoryOpen(false);
                            }}
                            className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm transition-all duration-200 ${
                              isActive
                                ? "bg-[#003B36] font-semibold text-white"
                                : "bg-white font-medium text-[#696F70] hover:bg-[#F5F7F5] hover:text-[#003B36]"
                            }`}
                          >
                            {category}

                            {isActive && (
                              <CheckCircle2
                                size={17}
                                className="shrink-0 text-white"
                              />
                            )}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[11px] text-[#85899B]">
                    Browse selected category
                  </span>

                  <span className="rounded-full bg-[#003B36]/[0.06] px-3 py-1 text-[10px] font-bold text-[#003B36]">
                    {filteredProjects.length}{" "}
                    {filteredProjects.length === 1 ? "Project" : "Projects"}
                  </span>
                </div>
              </div>

              {/* DESKTOP CATEGORY TABS */}
              <div className="hidden flex-wrap items-center gap-2 sm:flex">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={activeCategory === category}
                    className={`rounded-full border px-5 py-2.5 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                      activeCategory === category
                        ? "border-[#003B36] bg-[#003B36] text-white shadow-[0_5px_15px_rgba(0,59,54,0.15)]"
                        : "border-[#E7EBE8] bg-white text-[#696F70] hover:-translate-y-0.5 hover:border-[#07564E]/40 hover:bg-[#F5F7F5] hover:text-[#003B36]"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* LOADING */}
          {loading && (
            <div className="grid grid-cols-1 gap-5 pt-10 sm:grid-cols-2 xl:grid-cols-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="animate-pulse overflow-hidden rounded-2xl border border-[#E7EBE8]"
                >
                  <div className="aspect-[5/3] bg-[#F0F1EE]" />
                  <div className="space-y-3 p-5">
                    <div className="h-3 w-1/3 rounded bg-[#E7EBE8]" />
                    <div className="h-5 w-3/4 rounded bg-[#E7EBE8]" />
                    <div className="h-3 w-full rounded bg-[#E7EBE8]" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ERROR */}
          {!loading && loadError && (
            <div className="mt-10 rounded-2xl border border-rose-200 bg-rose-50 p-7 text-center">
              <p className="text-sm font-medium text-rose-700">
                {loadError}
              </p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-rose-700"
              >
                <RefreshCw size={15} />
                Try Again
              </button>
            </div>
          )}

          {/* EMPTY */}
          {!loading && !loadError && projects.length === 0 && (
            <div className="mt-10 rounded-[26px] border border-dashed border-[#D8DED9] bg-[#F8F9F7] px-6 py-16 text-center">
              <BriefcaseBusiness
                size={34}
                className="mx-auto text-[#A0A6A2]"
              />
              <h3 className="mt-5 text-xl font-semibold text-[#171A1A]">
                Projects Coming Soon
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-[#696F70]">
                New projects will appear here as they are published.
              </p>
            </div>
          )}

          {/* PROJECT GRID */}
          {!loading && !loadError && filteredProjects.length > 0 && (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: 10 }}
                variants={stagger}
                className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
              >
                {filteredProjects.map((project, index) => (
                  <motion.article
                    key={project._id || project.id}
                    variants={fadeUp}
                    transition={{ duration: 0.45 }}
                    className="group overflow-hidden rounded-2xl border border-[#E7EBE8] bg-white transition duration-500 hover:-translate-y-1.5 hover:border-[#07564E]/25 hover:shadow-[0_18px_40px_rgba(0,59,54,0.08)]"
                  >
                    <div className="relative aspect-[5/3] w-full overflow-hidden bg-[#F5F7F5]">
                      <img
                        src={project.image || fallbackImage}
                        alt={project.title}
                        loading={index > 2 ? "lazy" : "eager"}
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = fallbackImage;
                        }}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#003B36]/20 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

                      <span className="absolute left-3 top-3 rounded-full border border-white/70 bg-white/95 px-3 py-1.5 text-[10px] font-semibold text-[#003B36] shadow-sm backdrop-blur">
                        {project.category}
                      </span>

                      {project.featured && (
                        <span className="absolute right-3 top-3 rounded-full bg-[#A37547] px-3 py-1.5 text-[10px] font-semibold text-white shadow-sm">
                          Featured
                        </span>
                      )}

                      {project.projectUrl && (
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${project.title}`}
                          className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white text-[#003B36] opacity-0 shadow-lg transition duration-300 hover:bg-[#003B36] hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
                        >
                          <ArrowUpRight size={18} />
                        </a>
                      )}
                    </div>

                    <div className="p-4 sm:p-5">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="font-mono text-[9px] font-medium tracking-[0.12em] text-[#07564E]">
                          PROJECT / {String(index + 1).padStart(2, "0")}
                        </span>

                        {project.projectUrl ? (
                          <a
                            href={project.projectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title}`}
                          >
                            <ExternalLink
                              size={14}
                              className="text-[#A2AAA5] transition group-hover:text-[#A37547]"
                            />
                          </a>
                        ) : (
                          <Globe2
                            size={14}
                            className="text-[#A2AAA5]"
                          />
                        )}
                      </div>

                      <h3 className="line-clamp-2 min-h-[44px] text-base font-semibold leading-snug text-[#171A1A] transition group-hover:text-[#003B36]">
                        {project.title}
                      </h3>

                      <p className="mt-2 line-clamp-3 min-h-[60px] text-xs leading-5 text-[#696F70]">
                        {project.description ||
                          "A digital experience designed to deliver a professional online presence."}
                      </p>

                      {project.technologies?.length > 0 && (
                        <div className="mt-3 flex min-h-[27px] flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full bg-[#F5F7F5] px-2.5 py-1 text-[9px] font-medium text-[#696F70]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-4 border-t border-[#E7EBE8] pt-4">
                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-2 text-[11px] font-bold text-[#003B36] transition hover:gap-3 hover:text-[#A37547] sm:text-xs"
                        >
                          Discuss a Similar Project
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </AnimatePresence>
          )}

          {!loading &&
            !loadError &&
            projects.length > 0 &&
            filteredProjects.length === 0 && (
              <p className="py-16 text-center text-sm text-[#696F70]">
                No projects found in this category.
              </p>
            )}
        </div>
      </section>

      {/* PROJECT INQUIRY */}
      <section className="bg-[#F5F7F5] px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="lg:sticky lg:top-28"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#07564E]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D7263D]" />
                Let's Collaborate
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-semibold leading-tight text-[#171A1A] sm:text-4xl"
            >
              Have an Idea?
              <span className="block text-[#003B36]">
                Let's Make It Real.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-md text-sm leading-7 text-[#696F70] sm:text-base"
            >
              Share your requirements, goals, and vision. Let's
              discuss a website solution that works for your business.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-7 rounded-[22px] border border-[#E7EBE8] bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#003B36]/10 text-[#003B36]">
                <Send size={20} />
              </div>

              <h3 className="mt-4 text-base font-semibold text-[#171A1A]">
                Prefer to talk directly?
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#696F70]">
                Get in touch and tell me what you have in mind.
              </p>

              <a
                href="mailto:sachindeveloper63@gmail.com"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#003B36] transition hover:text-[#A37547]"
              >
                sachindeveloper63@gmail.com
                <ArrowUpRight size={16} />
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-5 flex items-center gap-3 text-xs text-[#696F70]"
            >
              <CheckCircle2 size={17} className="text-[#07564E]" />
              Clear communication and project-focused discussions
            </motion.div>
          </motion.div>

          {/* INQUIRY FORM */}
          <motion.form
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="rounded-[24px] border border-[#E4E6EF] bg-white p-5 shadow-[0_15px_40px_rgba(23,26,43,0.06)] sm:p-7"
          >
            <div className="mb-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7765D8]">
                Project Details
              </span>

              <h3 className="mt-2 text-xl font-semibold text-[#171A2B] sm:text-2xl">
                Tell Me About Your Project
              </h3>

              <p className="mt-2 text-xs leading-6 text-[#85899B] sm:text-sm">
                Fill in the details below to start a conversation.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* NAME */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#171A2B] sm:text-sm">
                  Your Name *
                </label>

                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-[#E4E6EF] bg-[#F5F6FA] px-4 py-3 text-sm text-[#171A2B] outline-none transition placeholder:text-[#A0A3B0] focus:border-[#7765D8] focus:bg-white focus:ring-0"
                />
              </div>

              {/* PHONE */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#171A2B] sm:text-sm">
                  Phone Number *
                </label>

                <input
                  type="tel"
                  name="phone"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="w-full rounded-xl border border-[#E4E6EF] bg-[#F5F6FA] px-4 py-3 text-sm text-[#171A2B] outline-none transition placeholder:text-[#A0A3B0] focus:border-[#7765D8] focus:bg-white focus:ring-0"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#171A2B] sm:text-sm">
                  Email Address *
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  className="w-full rounded-xl border border-[#E4E6EF] bg-[#F5F6FA] px-4 py-3 text-sm text-[#171A2B] outline-none transition placeholder:text-[#A0A3B0] focus:border-[#7765D8] focus:bg-white focus:ring-0"
                />
              </div>

              {/* SERVICE */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#171A2B] sm:text-sm">
                  Select a Service *
                </label>

                <select
                  name="service"
                  required
                  value={form.service}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#E4E6EF] bg-[#F5F6FA] px-4 py-3 text-sm text-[#171A2B] outline-none transition focus:border-[#7765D8] focus:bg-white focus:ring-0"
                >
                  <option value="">Choose a service</option>
                  <option value="Business Website Development">
                    Business Website Development
                  </option>
                  <option value="E-Commerce Development">
                    E-Commerce Development
                  </option>
                  <option value="Portfolio Website">
                    Portfolio Website
                  </option>
                  <option value="Landing Page Development">
                    Landing Page Development
                  </option>
                  <option value="WordPress Development">
                    WordPress Development
                  </option>
                  <option value="Web Application Development">
                    Web Application Development
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* PROJECT REQUIREMENTS */}
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[#171A2B] sm:text-sm">
                  Project Requirements *
                </label>

                <textarea
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, goals and requirements..."
                  className="w-full resize-none rounded-xl border border-[#E4E6EF] bg-[#F5F6FA] px-4 py-3 text-sm text-[#171A2B] outline-none transition placeholder:text-[#A0A3B0] focus:border-[#7765D8] focus:bg-white focus:ring-0"
                />
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={submitState.loading}
              className="mt-5 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#7765D8] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(119,101,216,0.2)] transition duration-300 hover:-translate-y-1 hover:bg-[#6251C4] hover:shadow-[0_12px_25px_rgba(119,101,216,0.3)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {submitState.loading ? "Sending..." : "Send Project Inquiry"}
              <Send size={16} />
            </button>

            {/* SUBMISSION MESSAGE */}
            {submitState.message && (
              <p
                role="status"
                className={`mt-4 text-sm ${
                  submitState.error
                    ? "text-rose-600"
                    : "text-[#6251C4]"
                }`}
              >
                {submitState.message}
              </p>
            )}
          </motion.form>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-white px-5 py-16 sm:px-8 md:py-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] border border-[#E7EBE8] bg-[#F5F7F5] px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#D9C8AE]/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#D7263D]/[0.07] blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#003B36]/10 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#07564E] sm:text-xs">
              <Sparkles size={14} />
              Your Next Project Starts Here
            </span>

            <h2 className="mt-6 text-3xl font-semibold leading-tight text-[#171A1A] sm:text-4xl lg:text-5xl">
              Let's Build Something
              <span className="block text-[#003B36]">
                Worth Remembering.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#696F70] sm:text-base">
              Have a business idea or a website project in mind?
              Let's create a modern digital experience that
              represents your brand.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#003B36] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#07564E]"
              >
                Let's Talk
                <ArrowUpRight size={17} />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#003B36]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#003B36] transition hover:-translate-y-1 hover:border-[#003B36]/40"
              >
                Explore Services
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
