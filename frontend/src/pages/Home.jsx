
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../services/api";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Code2,
  Monitor,
  ShoppingBag,
  Palette,
  Smartphone,
  Layers3,
  Zap,
  ShieldCheck,
  Headphones,
  Sparkles,
  Send,
  Quote,
  Plus,
  Minus,
  Rocket,
  Search,
  Settings2,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const C = {
  teal: "#003B36",
  tealLight: "#07564E",
  red: "#D7263D",
  purple: "#6425E8",
  ink: "#171A1A",
  muted: "#696F70",
  soft: "#F5F7F5",
  line: "#E7EBE8",
};

const reveal = {
  hidden: { opacity: 0, y: 38 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const services = [
  {
    number: "01",
    icon: Monitor,
    title: "Custom Website Development",
    description:
      "Professional, responsive websites tailored to your brand, business goals and customers.",
    tags: ["Business Websites", "Custom UI", "Responsive"],
  },
  {
    number: "02",
    icon: ShoppingBag,
    title: "E-commerce Development",
    description:
      "Powerful online stores with product management, shopping experiences and smooth checkout flows.",
    tags: ["WooCommerce", "MERN", "Online Stores"],
  },
  {
    number: "03",
    icon: Code2,
    title: "React Development",
    description:
      "Modern and interactive web applications built with scalable frontend architecture.",
    tags: ["React", "JavaScript", "Web Apps"],
  },
  {
    number: "04",
    icon: Layers3,
    title: "WordPress Development",
    description:
      "Flexible WordPress websites that are easy to manage, update and grow with your business.",
    tags: ["WordPress", "Elementor", "WooCommerce"],
  },
  {
    number: "05",
    icon: Palette,
    title: "Figma to Website",
    description:
      "Transform your design concepts into pixel-conscious, responsive web experiences.",
    tags: ["Figma", "UI Development", "Frontend"],
  },
  {
    number: "06",
    icon: Smartphone,
    title: "Website Redesign",
    description:
      "Give your existing website a fresh identity with better usability and modern design.",
    tags: ["Redesign", "Performance", "UX"],
  },
];

const process = [
  {
    icon: Search,
    title: "Discovery & Planning",
    description:
      "We understand your business, audience, requirements and project goals.",
  },
  {
    icon: Palette,
    title: "Design & Development",
    description:
      "We create the visual direction and develop a responsive digital experience.",
  },
  {
    icon: Settings2,
    title: "Testing & Refinement",
    description:
      "We check usability, responsiveness, performance and important details.",
  },
  {
    icon: Rocket,
    title: "Launch & Support",
    description:
      "Your website goes live, ready for visitors, customers and future growth.",
  },
];

const benefits = [
  {
    icon: Zap,
    title: "Modern Development",
    text: "Current technologies and thoughtful development practices.",
  },
  {
    icon: ShieldCheck,
    title: "Quality & Reliability",
    text: "Careful implementation with attention to performance and detail.",
  },
  {
    icon: Headphones,
    title: "Clear Communication",
    text: "A straightforward process with updates along the way.",
  },
];

const faqs = [
  {
    q: "What types of websites do you develop?",
    a: "I develop business websites, portfolio websites, e-commerce stores, landing pages, WordPress websites and custom React web applications.",
  },
  {
    q: "Will my website work on mobile devices?",
    a: "Yes. Responsive layouts are part of the development process so your website can adapt to mobile, tablet and desktop screens.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. I can help refresh the visual design, improve the user experience and modernize your existing website.",
  },
  {
    q: "How can I discuss my project?",
    a: "Use the contact form or email me directly. Share your requirements and I can discuss the next steps with you.",
  },
];

function Reveal({ children, className = "" }) {
  return (
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p
        className={`mb-4 text-xs font-bold uppercase tracking-[0.24em] ${
          light ? "text-[#B7A1FF]" : "text-[#6425E8]"
        }`}
      >
        {eyebrow}
      </p>

      <h2
        className={`text-[22px] font-semibold leading-[1.16] tracking-[-0.035em] sm:text-[32px] ${
          light ? "text-white" : "text-[#171A1A]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 text-[15px] leading-7 ${
            light ? "text-white/65" : "text-[#696F70]"
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}

function Home() {
  const [openFaq, setOpenFaq] = useState(0);

  // Dynamic homepage projects
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  useEffect(() => {
    let active = true;

    const loadProjects = async () => {
      try {
        const response = await api.get("/projects", {
          params: { limit: 50 },
        });

        const data = response.data;

        const allProjects = Array.isArray(data)
          ? data
          : data?.projects || data?.items || [];

        const publishedProjects = allProjects
          .filter((project) => project.published !== false)
          .sort(
            (a, b) =>
              Number(a.displayOrder || 0) -
              Number(b.displayOrder || 0)
          );

        const featuredProjects = publishedProjects.filter(
          (project) => project.featured === true
        );

        const homepageProjects =
          featuredProjects.length > 0
            ? featuredProjects
            : publishedProjects;

        if (active) {
          setProjects(homepageProjects.slice(0, 4));
        }
      } catch (error) {
        console.error("Unable to load homepage projects:", error);

        if (active) {
          setProjects([]);
        }
      } finally {
        if (active) {
          setProjectsLoading(false);
        }
      }
    };

    loadProjects();

    return () => {
      active = false;
    };
  }, []);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus({ type: "", message: "" });

    try {
      const response = await api.post("/contact", {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        service: form.service,
        message: form.message.trim(),
      });

      setSubmitStatus({
        type: "success",
        message:
          response.data?.message ||
          "Your project inquiry has been submitted successfully.",
      });

      setForm({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    } catch (error) {
      console.error("Project inquiry submission failed:", error);
      setSubmitStatus({
        type: "error",
        message:
          error.response?.data?.message ||
          "Unable to submit your inquiry right now. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="overflow-hidden bg-white text-[#171A1A]">

      {/* HERO */}
      <section className="relative bg-[#F5F7F5]">
        <div className="pointer-events-none absolute -right-32 top-0 h-[500px] w-[500px] rounded-full bg-[#6425E8]/[0.07] blur-[100px]" />

        <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#D7263D]/[0.06] blur-[100px]" />

        <div className="relative mx-auto grid min-h-[690px] max-w-[1320px] items-center gap-14 px-6 py-20 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-14 lg:py-24">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="relative z-10"
          >
            <motion.div
              variants={reveal}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#003B36]/15 bg-white px-4 py-2 shadow-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D7263D] opacity-40" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#D7263D]" />
              </span>

              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#003B36]">
                Independent Web Developer
              </span>
            </motion.div>

            <motion.h1
              variants={reveal}
              className="max-w-[720px] text-[46px] font-semibold leading-[1.04] tracking-[-0.06em] sm:text-[62px] lg:text-[72px]"
            >
              Your ideas deserve a{" "}
              <span className="relative inline-block text-[#003B36]">
                powerful
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 220 13"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 9C61 2 153 1 216 7"
                    stroke="#D7263D"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              digital presence.
            </motion.h1>

            <motion.p
              variants={reveal}
              className="mt-8 max-w-xl text-[16px] leading-8 text-[#626A68] sm:text-[17px]"
            >
              I build modern websites, powerful web applications and digital
              experiences that help businesses stand out, connect with people
              and grow online.
            </motion.p>

            <motion.div
              variants={reveal}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/contact"
                className="group inline-flex items-center gap-4 rounded-full bg-[#003B36] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(0,59,54,0.2)] transition duration-300 hover:-translate-y-1 hover:bg-[#07564E] hover:shadow-[0_18px_38px_rgba(0,59,54,0.28)]"
              >
                Start Your Project

                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition group-hover:translate-x-1">
                  <ArrowUpRight size={17} />
                </span>
              </Link>

              <Link
                to="/portfolio"
                className="group inline-flex items-center gap-2 rounded-full border border-[#003B36]/20 bg-white px-7 py-4 text-sm font-semibold text-[#003B36] transition hover:-translate-y-1 hover:border-[#003B36] hover:shadow-lg"
              >
                Explore My Work
                <ArrowRight
                  size={16}
                  className="transition group-hover:translate-x-1"
                />
              </Link>
            </motion.div>

            <motion.div
              variants={reveal}
              className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-5 border-t border-[#003B36]/10 pt-7"
            >
              <div>
                <p className="text-2xl font-semibold tracking-tight text-[#003B36]">
                  20+
                </p>
                <p className="mt-1 text-xs text-[#777E7C]">
                  Projects worked on
                </p>
              </div>

              <div className="h-9 w-px bg-[#003B36]/15" />

              <div>
                <p className="text-2xl font-semibold tracking-tight text-[#003B36]">
                  1+
                </p>
                <p className="mt-1 text-xs text-[#777E7C]">
                  Years of experience
                </p>
              </div>

              <div className="h-9 w-px bg-[#003B36]/15" />

              <div>
                <p className="text-2xl font-semibold tracking-tight text-[#003B36]">
                  100%
                </p>
                <p className="mt-1 text-xs text-[#777E7C]">
                  Focus on quality
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* HERO VISUAL */}
          <motion.div
            initial={{ opacity: 0, x: 55, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative mx-auto w-full max-w-[560px]"
          >
            <div className="absolute -right-5 -top-8 h-40 w-40 rounded-full border border-[#6425E8]/20" />

            <div className="absolute -bottom-7 -left-8 h-36 w-36 rounded-full border border-[#D7263D]/20" />

            <div className="relative overflow-hidden rounded-[30px] border border-white bg-white p-3 shadow-[0_30px_90px_rgba(0,30,25,0.16)]">
              <div className="relative h-[390px] overflow-hidden rounded-[23px] bg-[#003B36] sm:h-[460px]">
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=90"
                  alt="Modern web development workspace"
                  className="h-full w-full object-cover opacity-65"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#00231F] via-[#003B36]/30 to-transparent" />

                <div className="absolute left-7 top-7 flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-4 py-2 backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#B7F5A7]" />

                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
                    Design. Develop. Deliver.
                  </span>
                </div>

                <div className="absolute bottom-8 left-7 right-7">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#B7A1FF]">
                    Digital craftsmanship
                  </p>

                  <h3 className="max-w-sm text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                    Build something people remember.
                  </h3>

                  <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-5">
                    <span className="text-xs text-white/65">
                      Creative development
                    </span>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#003B36]">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-8 top-[22%] hidden items-center gap-3 rounded-2xl border border-[#E7EBE8] bg-white p-4 shadow-[0_15px_45px_rgba(0,0,0,0.1)] sm:flex"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#6425E8]/10 text-[#6425E8]">
                <Code2 size={21} />
              </div>

              <div>
                <p className="text-xs font-bold text-[#171A1A]">
                  Clean development
                </p>
                <p className="mt-1 text-[10px] text-[#777E7C]">
                  Built with purpose
                </p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 9, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-5 right-3 flex items-center gap-3 rounded-2xl border border-[#E7EBE8] bg-white p-4 shadow-[0_15px_45px_rgba(0,0,0,0.1)] sm:right-[-20px]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D7263D]/10 text-[#D7263D]">
                <Sparkles size={21} />
              </div>

              <div>
                <p className="text-xs font-bold text-[#171A1A]">
                  Thoughtful design
                </p>
                <p className="mt-1 text-[10px] text-[#777E7C]">
                  Every detail matters
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* TECHNOLOGIES */}
        <div className="relative overflow-hidden border-t border-[#003B36]/10 bg-white py-6">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-5 px-6 sm:px-10 lg:flex-row lg:items-center lg:gap-12 lg:px-14">
            <p className="shrink-0 text-[11px] font-bold uppercase tracking-[0.2em] text-[#929A96]">
              Technologies & expertise
            </p>

            <div className="relative min-w-0 flex-1 overflow-hidden">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent" />

              <div className="tech-slider-track flex w-max items-center gap-12">
                {[...Array(2)].map((_, loopIndex) => (
                  <div
                    key={loopIndex}
                    className="flex shrink-0 items-center gap-12"
                    aria-hidden={loopIndex === 1}
                  >
                    {[
                      "React JS",
                      "WordPress",
                      "Node.js",
                      "MongoDB",
                      "WooCommerce",
                      "JavaScript",
                    ].map((technology) => (
                      <span
                        key={`${loopIndex}-${technology}`}
                        className="whitespace-nowrap text-sm font-semibold text-[#52605B] transition-colors duration-300 hover:text-[#D7263D]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <style>{`
            .tech-slider-track {
              animation: techSlide 22s linear infinite;
              will-change: transform;
            }

            .tech-slider-track:hover {
              animation-play-state: paused;
            }

            @keyframes techSlide {
              from {
                transform: translateX(0);
              }
              to {
                transform: translateX(-50%);
              }
            }

            @media (prefers-reduced-motion: reduce) {
              .tech-slider-track {
                animation: none;
              }
            }
          `}</style>
        </div>
      </section>

      {/* ABOUT */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1320px] items-center gap-16 px-6 sm:px-10 lg:grid-cols-2 lg:px-14">
          <Reveal className="relative">
            <div className="relative overflow-hidden rounded-[28px] bg-[#E9EFEC]">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1100&q=85"
                alt="Creative team working together"
                loading="lazy"
                className="h-[440px] w-full object-cover sm:h-[540px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#003B36]/45 to-transparent" />

              <div className="absolute bottom-6 left-6 rounded-2xl border border-white/20 bg-[#003B36]/90 p-5 text-white shadow-xl backdrop-blur-md">
                <p className="text-3xl font-semibold">20+</p>
                <p className="mt-1 text-xs text-white/70">
                  Projects worked on
                </p>
              </div>
            </div>

            <div className="absolute -right-5 -top-5 -z-0 h-28 w-28 rounded-3xl border-2 border-[#D7263D]/30" />
            <div className="absolute -bottom-5 -left-5 -z-0 h-28 w-28 rounded-3xl border-2 border-[#6425E8]/20" />
          </Reveal>

          <div className="relative z-10">
            <SectionHeading
              eyebrow="A little about me"
              title="I turn complex ideas into simple digital experiences."
              description="I'm Sachin Sharma, a web developer focused on creating modern, responsive and user-friendly websites that help businesses build a stronger online presence."
            />

            <Reveal>
              <p className="text-[15px] leading-8 text-[#696F70]">
                I work across WordPress, React JS and modern web technologies.
                From business websites to e-commerce platforms and custom
                solutions, my focus is on thoughtful design, clean development
                and a smooth experience for every visitor.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "Modern & responsive design",
                  "Clean development approach",
                  "Business-focused solutions",
                  "Performance-conscious builds",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#003B36]/10 text-[#003B36]">
                      <Check size={14} />
                    </span>

                    <span className="text-sm font-medium text-[#333B38]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                to="/about"
                className="group mt-10 inline-flex items-center gap-3 rounded-full bg-[#003B36] px-7 py-4 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#07564E]"
              >
                More About Me
                <ArrowUpRight
                  size={17}
                  className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#F5F7F5] py-24 sm:py-32">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
          <SectionHeading
            eyebrow="What I can do"
            title="Digital solutions designed to move your business forward."
            description="From a first idea to a complete online experience, get the right digital solution for your goals."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.number}
                  variants={reveal}
                  whileHover={{ y: -8 }}
                  className="group relative overflow-hidden rounded-[22px] border border-[#E2E9E4] bg-white p-7 shadow-[0_6px_24px_rgba(0,40,30,0.035)] transition-shadow duration-300 hover:shadow-[0_22px_50px_rgba(0,40,30,0.11)] sm:p-8"
                >
                  <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#6425E8]/[0.045] transition duration-500 group-hover:scale-150 group-hover:bg-[#6425E8]/[0.09]" />

                  <div className="relative flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#003B36] text-white shadow-lg shadow-[#003B36]/15 transition duration-300 group-hover:rotate-[-7deg] group-hover:bg-[#6425E8]">
                      <Icon size={24} strokeWidth={1.7} />
                    </div>

                    <span className="text-xs font-bold tracking-widest text-[#A4ABA7]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="relative mt-9 text-xl font-semibold leading-snug tracking-tight text-[#171A1A]">
                    {service.title}
                  </h3>

                  <p className="relative mt-4 min-h-[76px] text-sm leading-7 text-[#707976]">
                    {service.description}
                  </p>

                  <div className="relative mt-6 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#F3F5F3] px-3 py-1.5 text-[10px] font-semibold text-[#59635F]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    to="/services"
                    className="relative mt-8 inline-flex items-center gap-2 text-xs font-bold text-[#003B36] transition group-hover:text-[#6425E8]"
                  >
                    Explore service
                    <ArrowUpRight size={15} />
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* FEATURED WORK - DYNAMIC PROJECTS */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Selected projects"
              title="Work that brings ideas to life."
              description="Explore selected projects published from my portfolio."
            />

            <Link
              to="/portfolio"
              className="mb-12 inline-flex shrink-0 items-center gap-3 self-start rounded-full border border-[#003B36]/20 px-6 py-3.5 text-xs font-bold text-[#003B36] transition hover:border-[#003B36] hover:bg-[#003B36] hover:text-white sm:self-auto"
            >
              View All Projects
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {projectsLoading ? (
            <div className="grid gap-8 md:grid-cols-4">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="animate-pulse">
                  <div className="h-[280px] rounded-[22px] bg-[#F0F3F0] sm:h-[350px]" />
                  <div className="mt-6 h-3 w-32 rounded bg-[#E9EFEC]" />
                  <div className="mt-4 h-7 w-2/3 rounded bg-[#E9EFEC]" />
                  <div className="mt-3 h-4 w-full rounded bg-[#F0F3F0]" />
                </div>
              ))}
            </div>
          ) : projects.length > 0 ? (
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.08 }}
              className="grid gap-8 md:grid-cols-2"
            >
              {projects.map((project, index) => {
                const projectName =
                  project.title || project.name || "Untitled Project";

                const projectImage = project.image || project.coverImage;

                return (
                  <motion.article
                    key={project._id || project.slug || index}
                    variants={reveal}
                    className="group"
                  >
                    <div className="relative overflow-hidden rounded-[22px] bg-[#E9EFEC]">
                      <div className="absolute left-5 top-5 z-10 rounded-full bg-white/90 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[#003B36] backdrop-blur">
                        Project {String(index + 1).padStart(2, "0")}
                      </div>

                      {projectImage ? (
                        <img
                          src={projectImage}
                          alt={`${projectName} project preview`}
                          loading="lazy"
                          className="h-[280px] w-full transition duration-700 group-hover:scale-105 sm:h-[350px]"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <div className="flex h-[280px] w-full items-center justify-center bg-gradient-to-br from-[#003B36] to-[#07564E] sm:h-[350px]">
                          <div className="text-center text-white">
                            <Code2 size={48} className="mx-auto opacity-70" />
                            <p className="mt-4 text-sm font-semibold">
                              {projectName}
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#003B36]/50 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

                      {project.projectUrl ? (
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${projectName}`}
                          className="absolute bottom-5 right-5 flex h-12 w-12 translate-y-4 items-center justify-center rounded-full bg-white text-[#003B36] opacity-0 shadow-xl transition duration-300 hover:bg-[#D7263D] hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
                        >
                          <ArrowUpRight size={20} />
                        </a>
                      ) : (
                        <Link
                          to="/contact"
                          aria-label={`Discuss a project like ${projectName}`}
                          className="absolute bottom-5 right-5 flex h-12 w-12 translate-y-4 items-center justify-center rounded-full bg-white text-[#003B36] opacity-0 shadow-xl transition duration-300 hover:bg-[#D7263D] hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
                        >
                          <ArrowUpRight size={20} />
                        </Link>
                      )}
                    </div>

                    <div className="flex items-start justify-between gap-5 px-1 pt-6">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#6425E8]">
                          {project.category || "Web Development"}
                        </p>

                        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#171A1A]">
                          {projectName}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-[#777E7C]">
                          {project.description ||
                            "A digital project designed and developed with attention to detail."}
                        </p>
                      </div>

                      <span className="mt-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E3E8E4] text-[#003B36] transition group-hover:border-[#003B36] group-hover:bg-[#003B36] group-hover:text-white">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          ) : (
            <div className="rounded-[24px] border border-dashed border-[#DCE4DE] bg-[#F8FAF8] px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#003B36]/10 text-[#003B36]">
                <Code2 size={28} />
              </div>

              <h3 className="mt-6 text-xl font-semibold text-[#171A1A]">
                Projects coming soon
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#696F70]">
                New projects will appear here once they are published in the
                portfolio.
              </p>

              <Link
                to="/portfolio"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#003B36] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#07564E]"
              >
                Explore Portfolio
                <ArrowUpRight size={17} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* WHY CHOOSE ME */}
      <section className="relative overflow-hidden bg-[#003B36] py-24 text-white sm:py-32">
        <div className="absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full border border-white/[0.08]" />
        <div className="absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full border border-white/[0.08]" />
        <div className="absolute -bottom-48 -left-20 h-[400px] w-[400px] rounded-full bg-[#6425E8]/20 blur-[90px]" />

        <div className="relative mx-auto grid max-w-[1320px] gap-14 px-6 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-14">
          <div>
            <SectionHeading
              light
              eyebrow="Why work with me"
              title="Good websites need more than good looks."
              description="A successful digital experience combines design, usability, performance and a clear understanding of your business."
            />

            <Reveal>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#003B36] transition hover:-translate-y-1 hover:bg-[#D7263D] hover:text-white"
              >
                Let's Work Together
                <ArrowUpRight size={17} />
              </Link>
            </Reveal>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-4"
          >
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={reveal}
                  whileHover={{ x: 7 }}
                  className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm transition hover:border-white/25 hover:bg-white/[0.1] sm:p-7"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#003B36]">
                    <Icon size={22} />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-white/60">
                      {item.text}
                    </p>
                  </div>

                  <span className="ml-auto text-xs font-bold text-white/30">
                    0{index + 1}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="relative overflow-hidden bg-[#F5F7F5] py-24 sm:py-32">
        <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#B7A1FF]/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-[#D7263D]/5 blur-3xl" />

        <div className="relative mx-auto max-w-[1100px] px-6 sm:px-10 lg:px-14">
          <SectionHeading
            eyebrow="How it works"
            title="From your idea to a successful launch."
            description="A simple process to turn your vision into reality."
          />

          <div className="relative mt-16">
            <svg
              className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
              viewBox="0 0 1000 720"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M250 65 L750 65 C900 65 900 350 750 350 L250 350 C100 350 100 635 250 635"
                stroke="#B7A1FF"
                strokeWidth="2.5"
                strokeDasharray="7 9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="relative z-10 grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-2 lg:gap-y-[72px]"
            >
              {[
                {
                  number: "01",
                  title: "Understand Requirements",
                  description:
                    "We discuss your goals, ideas and project requirements.",
                  image:
                    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=300&q=85",
                },
                {
                  number: "02",
                  title: "Design & Approval",
                  description:
                    "We share the design, gather feedback and get your approval.",
                  image:
                    "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=300&q=85",
                },
                {
                  number: "04",
                  title: "Development & Testing",
                  description: "We build, test and refine your website.",
                  image:
                    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=300&q=85",
                },
                {
                  number: "03",
                  title: "Advance Payment",
                  description:
                    "The project begins with the agreed advance payment.",
                  image:
                    "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=300&q=85",
                },
                {
                  number: "05",
                  title: "Final Review & Launch",
                  description: "After approval, your website goes live.",
                  image:
                    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&q=85",
                },
              ].map((step) => (
                <motion.div
                  key={step.number}
                  variants={reveal}
                  className="group relative flex min-h-[176px] items-start gap-5 rounded-[24px] border border-[#E7EBE8] bg-white p-6 shadow-[0_8px_30px_rgba(23,26,26,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#B7A1FF] hover:shadow-[0_18px_45px_rgba(23,26,26,0.08)]"
                >
                  <div className="mt-1 h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#B7A1FF] bg-white p-1 shadow-[0_0_0_5px_#F5F7F5] transition-all duration-300 group-hover:border-[#6425E8]">
                    <img
                      src={step.image}
                      alt={step.title}
                      loading="lazy"
                      className="h-full w-full rounded-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#6425E8]">
                      Step {step.number}
                    </p>

                    <h3 className="text-lg font-semibold leading-snug text-[#171A1A]">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#696F70]">
                      {step.description}
                    </p>

                    <div className="mt-5 h-[3px] w-9 rounded-full bg-[#D7263D] transition-all duration-500 group-hover:w-16" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 flex flex-col items-center justify-between gap-6 rounded-[28px] border border-[#E7EBE8] bg-white p-8 shadow-sm sm:flex-row sm:p-10"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6425E8]">
                Ready to get started?
              </p>

              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#171A1A] sm:text-3xl">
                Let's bring your vision to life.
              </h3>

              <p className="mt-2 text-sm leading-7 text-[#696F70]">
                Let's create something amazing together.
              </p>
            </div>

            <Link
              to="/contact"
              className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#003B36] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#07564E] hover:shadow-lg"
            >
              Start Your Project
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CLIENT FEEDBACK */}
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-[900px] px-6 text-center sm:px-10">
          <Reveal>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#6425E8]/10 text-[#6425E8]">
              <Quote size={25} />
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.22em] text-[#6425E8]">
              Client feedback
            </p>

            <h2 className="mt-4 text-[22px] font-semibold tracking-tight text-[#171A1A] sm:text-[32px]">
              Great work starts with a great collaboration.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#737B77]">
              Every project is an opportunity to create something meaningful.
              This space can feature genuine client reviews when you have
              permission to publish them.
            </p>

            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#E7EBE8] px-5 py-3 text-xs font-semibold text-[#003B36]">
              <CheckCircle2 size={16} className="text-[#6425E8]" />
              Built around collaboration and quality
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#F5F7F5] py-24 sm:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-14 px-6 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:px-14">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title="A few things you may want to know."
            description="Some quick answers to help you understand the development process and available services."
          />

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <Reveal key={faq.q}>
                  <div className="overflow-hidden rounded-2xl border border-[#E1E8E2] bg-white transition hover:shadow-md">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left"
                    >
                      <span className="text-sm font-semibold text-[#202A26] sm:text-base">
                        {faq.q}
                      </span>

                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#003B36]/[0.07] text-[#003B36]">
                        {isOpen ? (
                          <Minus size={16} />
                        ) : (
                          <Plus size={16} />
                        )}
                      </span>
                    </button>

                    <motion.div
                      initial={false}
                      animate={{
                        height: isOpen ? "auto" : 0,
                        opacity: isOpen ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-7 text-[#707976]">
                        {faq.a}
                      </p>
                    </motion.div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="relative overflow-hidden bg-white py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1320px] items-stretch gap-10 px-6 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-14">

          {/* LEFT CONTENT */}
          <div className="flex flex-col">
            <SectionHeading
              eyebrow="Let's talk about your project"
              title="Have an idea? Let's make it happen."
              description="Tell me about your plans, goals and requirements. Let's build something great together."
            />

            <Reveal className="mt-8 flex flex-1 flex-col gap-4">
              <a
                href="mailto:sachindeveloper63@gmail.com"
                className="group flex items-center gap-4 rounded-2xl border border-[#E7EBE8] bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-[#003B36]/30 hover:shadow-lg"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#003B36]/10 text-[#003B36]">
                  <Mail size={19} />
                </span>

                <span className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[#969D99]">
                    Email
                  </span>
                  <span className="mt-1 block break-all text-sm font-semibold text-[#171A1A]">
                    sachindeveloper63@gmail.com
                  </span>
                </span>

                <ArrowUpRight className="ml-auto shrink-0 text-[#003B36] transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              <a
                href="tel:+916386612776"
                className="group flex items-center gap-4 rounded-2xl border border-[#E7EBE8] bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-[#D7263D]/30 hover:shadow-lg"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D7263D]/10 text-[#D7263D]">
                  <Phone size={19} />
                </span>

                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[#969D99]">
                    Phone
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-[#171A1A]">
                    +91 6386612776
                  </span>
                </span>

                <ArrowUpRight className="ml-auto text-[#003B36] transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-[#E7EBE8] bg-white p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6425E8]/10 text-[#6425E8]">
                  <MapPin size={19} />
                </span>

                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[#969D99]">
                    Location
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-[#171A1A]">
                    New Delhi, India
                  </span>
                </span>
              </div>

              <div className="mt-auto rounded-2xl bg-[#F5F7F5] p-5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#6425E8]" />
                  <p className="text-xs font-bold uppercase tracking-wider text-[#6425E8]">
                    Let's work together
                  </p>
                </div>
                <p className="mt-2 text-sm leading-6 text-[#696F70]">
                  Have a project in mind? I'm ready to hear your ideas.
                </p>
              </div>
            </Reveal>
          </div>

          {/* RIGHT FORM */}
          <Reveal className="h-full">
              <form
                onSubmit={handleSubmit}
                className="flex h-full flex-col rounded-[28px] border border-[#E6EBE7] bg-[#F8FAF8] p-6 shadow-[0_20px_60px_rgba(0,40,30,0.07)] sm:p-8"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6425E8]">
                      Project inquiry
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#171A1A]">
                      Tell me about it.
                    </h3>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#003B36] text-white">
                    <Send size={19} />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-xs font-semibold text-[#333D38]">
                      Your name *
                    </span>
                    <input
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-[#DCE4DE] bg-white px-4 py-3 text-sm text-[#171A1A] outline-none transition placeholder:text-[#A3ABA6] focus:border-[#003B36]"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-xs font-semibold text-[#333D38]">
                      Email address *
                    </span>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="Enter Your Email"
                      className="w-full rounded-xl border border-[#DCE4DE] bg-white px-4 py-3 text-sm text-[#171A1A] outline-none transition placeholder:text-[#A3ABA6] focus:border-[#003B36]"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-xs font-semibold text-[#333D38]">
                      Phone number
                    </span>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="+91"
                      className="w-full rounded-xl border border-[#DCE4DE] bg-white px-4 py-3 text-sm text-[#171A1A] outline-none transition placeholder:text-[#A3ABA6] focus:border-[#003B36]"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-xs font-semibold text-[#333D38]">
                      Service required
                    </span>
                    <select
                      value={form.service}
                      onChange={(e) =>
                        setForm({ ...form, service: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#DCE4DE] bg-white px-4 py-3 text-sm text-[#171A1A] outline-none transition focus:border-[#003B36]"
                    >
                      <option value="">Select a service</option>
                      {services.map((service) => (
                        <option key={service.title} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="mt-4 block">
                  <span className="mb-2 block text-xs font-semibold text-[#333D38]">
                    Project details *
                  </span>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Tell me about your project..."
                    className="w-full resize-y rounded-xl border border-[#DCE4DE] bg-white px-4 py-3 text-sm text-[#171A1A] outline-none transition placeholder:text-[#A3ABA6] focus:border-[#003B36]"
                  />
                </label>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-[#003B36] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#07564E] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {isSubmitting ? "Submitting..." : "Send Project Inquiry"}
                  {!isSubmitting && (
                    <ArrowUpRight
                      size={18}
                      className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  )}
                </button>

                {submitStatus.message && (
                  <p
                    role="status"
                    className={`mt-3 text-center text-xs ${
                      submitStatus.type === "success"
                        ? "text-[#087A45]"
                        : "text-[#C62828]"
                    }`}
                  >
                    {submitStatus.message}
                  </p>
                )}

                <p className="mt-2 text-center text-[10px] text-[#929A96]">
                  Your inquiry will be submitted securely through this website.
                </p>
              </form>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-white px-6 pb-20 sm:px-10">
        <Reveal>
          <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[30px] bg-[#003B36] px-7 py-16 text-white shadow-[0_25px_70px_rgba(0,59,54,0.2)] sm:px-14 sm:py-20 lg:px-20">
            <div className="absolute -right-20 -top-40 h-[400px] w-[400px] rounded-full border border-white/10" />
            <div className="absolute -right-5 -top-24 h-[280px] w-[280px] rounded-full border border-white/10" />
            <div className="absolute -bottom-32 left-[40%] h-64 w-64 rounded-full bg-[#6425E8]/20 blur-[70px]" />

            <div className="relative flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B7A1FF]">
                  Have a project in mind?
                </p>

                <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-5xl">
                  Let's build something great together.
                </h2>

                <p className="mt-5 max-w-lg text-sm leading-7 text-white/65">
                  Your next digital project starts with one conversation.
                  Let's turn your vision into a meaningful online experience.
                </p>
              </div>

              <Link
                to="/contact"
                className="group inline-flex shrink-0 items-center gap-4 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#003B36] shadow-xl transition hover:-translate-y-1 hover:bg-[#D7263D] hover:text-white"
              >
                Get Started

                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#003B36]/10 transition group-hover:translate-x-1 group-hover:bg-white/20">
                  <ArrowUpRight size={18} />
                </span>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

export default Home;
