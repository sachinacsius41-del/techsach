
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Globe2,
  Layers3,
  MonitorSmartphone,
  ShoppingBag,
  Sparkles,
  CheckCircle2,
  Phone,
  Mail,
  Palette,
  LayoutTemplate,
  Rocket,
  ShieldCheck,
  Zap,
  Search,
  MousePointer2,
  ChevronRight,
  Send,
  Command,
} from "lucide-react";

const C = {
  teal: "#003B36",
  tealLight: "#07564E",
  red: "#D7263D",
  purple: "#6425E8",
  purpleLight: "#B7A1FF",
  ink: "#171A1A",
  muted: "#696F70",
  soft: "#F5F7F5",
  line: "#E7EBE8",
  white: "#FFFFFF",
};

const services = [
  {
    number: "01",
    title: "WordPress Business Website",
    subtitle: "Build a professional online presence",
    description:
      "Professional WordPress websites for businesses, agencies, startups, and service providers. Easy-to-manage websites designed to build trust, showcase your services, and generate enquiries.",
    icon: BriefcaseBusiness,
    features: [
      "Custom WordPress website design",
      "Elementor page builder integration",
      "Home, About, Services & Contact pages",
      "Admin dashboard and content management",
      "Contact forms and enquiry management",
      "SEO-friendly and mobile-responsive design",
    ],
    color: C.teal,
    tag: "WordPress Business",
  },
  {
    number: "02",
    title: "WooCommerce E-Commerce Website",
    subtitle: "Launch and manage your online store",
    description:
      "Complete WooCommerce-powered online stores with product management, shopping cart, checkout, payment integration, and an easy-to-use administration system to manage your business.",
    icon: ShoppingBag,
    features: [
      "Product, category and inventory management",
      "Product variations, sizes and attributes",
      "Shopping cart and secure checkout",
      "Payment gateway and shipping integration",
      "Order, customer and coupon management",
      "WooCommerce admin dashboard and sales reports",
    ],
    color: C.purple,
    tag: "WooCommerce",
  },
  {
    number: "03",
    title: "MERN Stack Website Development",
    subtitle: "Powerful full-stack web solutions",
    description:
      "Custom full-stack websites and web applications built using MongoDB, Express.js, React.js and Node.js. Designed with dynamic functionality, secure authentication, database integration, and dedicated admin management.",
    icon: Code2,
    features: [
      "MongoDB database and API integration",
      "React.js responsive frontend development",
      "Node.js and Express.js backend development",
      "User authentication and role-based access",
      "Custom admin dashboard and CRUD operations",
      "Payment integration and real-time functionality",
    ],
    color: C.red,
    tag: "Full-Stack Development",
  },
  {
    number: "04",
    title: "High-Converting Landing Page",
    subtitle: "Turn visitors into potential customers",
    description:
      "Modern, strategically designed landing pages that communicate your value, highlight your services, and guide visitors towards taking action. Ideal for marketing campaigns, products, businesses, and lead generation.",
    icon: LayoutTemplate,
    features: [
      "Conversion-focused page structure",
      "Compelling hero section and clear messaging",
      "Strategic call-to-action buttons",
      "Lead capture and contact forms",
      "Customer testimonials and trust sections",
      "Fast loading, responsive and SEO-friendly design",
    ],
    color: C.teal,
    tag: "Landing Pages",
  },
  {
    number: "05",
    title: "Portfolio Website Development",
    subtitle: "Showcase your work professionally",
    description:
      "Creative and professional portfolio websites for developers, freelancers, designers, agencies, and professionals. Present your projects, experience, skills, and achievements through a memorable digital identity.",
    icon: Layers3,
    features: [
      "Personal and professional branding",
      "Modern homepage and introduction",
      "Project showcase and case studies",
      "Skills, experience and achievements",
      "Contact form and social media integration",
      "Responsive layouts and smooth animations",
    ],
    color: C.purple,
    tag: "Personal Branding",
  },
  {
    number: "06",
    title: "Website Redesign & Optimization",
    subtitle: "Transform your existing website",
    description:
      "Improve your existing website with a modern visual identity, better user experience, responsive layouts, improved performance, and technical enhancements that help your business make a stronger impression.",
    icon: MonitorSmartphone,
    features: [
      "Modern UI and UX redesign",
      "Mobile and tablet responsiveness",
      "Website speed and performance improvements",
      "Navigation and content structure improvements",
      "SEO and technical optimization",
      "Bug fixing and functionality improvements",
    ],
    color: C.red,
    tag: "Website Improvement",
  },
];

const expertise = [
  {
    number: "01",
    title: "Responsive Development",
    description:
      "Websites that adapt beautifully to desktop, tablet, and mobile screens, providing a consistent user experience.",
    icon: MonitorSmartphone,
    color: C.teal,
  },
  {
    number: "02",
    title: "Modern Technologies",
    description:
      "Using WordPress, React, JavaScript, Tailwind CSS, and modern development tools to create practical web solutions.",
    icon: Code2,
    color: C.purple,
  },
  {
    number: "03",
    title: "Creative UI & UX",
    description:
      "Thoughtful layouts, clean interfaces, and intuitive navigation that make websites easier and more enjoyable to use.",
    icon: Palette,
    color: C.red,
  },
  {
    number: "04",
    title: "Performance & Quality",
    description:
      "Attention to loading speed, functionality, maintainability, and the details that make a website reliable.",
    icon: Zap,
    color: C.teal,
  },
];

const process = [
  {
    number: "01",
    title: "Discovery & Planning",
    description:
      "Understanding your business, goals, audience, and project requirements to create a clear development direction.",
    icon: Search,
    detail: "Understand the vision",
  },
  {
    number: "02",
    title: "Design & Development",
    description:
      "Building a modern and responsive website with thoughtful design, useful functionality, and attention to detail.",
    icon: Code2,
    detail: "Create the experience",
  },
  {
    number: "03",
    title: "Testing & Launch",
    description:
      "Checking responsiveness, functionality, and performance before preparing your website for launch.",
    icon: Rocket,
    detail: "Deliver with confidence",
  },
];

const initialForm = {
  name: "",
  phone: "",
  email: "",
  service: "",
  message: "",
};

const ease = [0.22, 1, 0.36, 1];

function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}) {
  const shouldReduceMotion = useReducedMotion();

  const initial = shouldReduceMotion
    ? { opacity: 1 }
    : {
        opacity: 0,
        y: direction === "up" ? 35 : 0,
        x:
          direction === "left"
            ? -35
            : direction === "right"
              ? 35
              : 0,
      };

  return (
    <motion.div
      initial={initial}
      whileInView={{
        opacity: 1,
        y: 0,
        x: 0,
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.75,
        delay,
        ease,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StaggerGroup({ children, className = "" }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.11,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StaggerItem({ children, className = "" }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: {
          opacity: shouldReduceMotion ? 1 : 0,
          y: shouldReduceMotion ? 0 : 28,
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.7,
            ease,
          },
        },
      }}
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
  centered = true,
  light = false,
}) {
  return (
    <Reveal
      className={`mb-14 max-w-3xl ${
        centered ? "mx-auto text-center" : "text-left"
      }`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] ${
          light
            ? "border-white/15 bg-white/[0.07] text-white/80"
            : "border-[#6425E8]/15 bg-[#6425E8]/[0.05] text-[#6425E8]"
        }`}
      >
        <Sparkles size={13} />
        {eyebrow}
      </div>

      <h2
        className={`text-3xl font-semibold leading-[1.15] tracking-[-0.04em] sm:text-4xl md:text-[46px] ${
          light ? "text-white" : "text-[#171A1A]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 text-sm leading-8 md:text-base ${
            light ? "text-white/60" : "text-[#696F70]"
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}

function ServiceCard({ service }) {
  const Icon = service.icon;
  const [expanded, setExpanded] = useState(false);
  const visibleFeatures = expanded
    ? service.features
    : service.features.slice(0, 3);

  return (
    <StaggerItem>
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease }}
        className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-[#E7EBE8] bg-white p-6 transition-all duration-300 hover:border-[#003B36]/30 hover:shadow-[0_22px_65px_rgba(0,59,54,0.09)] sm:p-7"
      >
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
          style={{ backgroundColor: `${service.color}20` }}
        />

        <div className="relative flex items-start justify-between">
          <div
            className="flex h-14 w-14 items-center justify-center rounded-[18px] transition-all duration-500 group-hover:rotate-[-7deg] group-hover:scale-110"
            style={{
              backgroundColor: `${service.color}10`,
              color: service.color,
            }}
          >
            <Icon size={25} strokeWidth={1.7} />
          </div>

          <span className="font-mono text-xs tracking-widest text-[#AAB1AD]">
            / {service.number}
          </span>
        </div>

        <div className="relative mt-6">
          <span
            className="text-[10px] font-bold uppercase tracking-[0.2em]"
            style={{ color: service.color }}
          >
            {service.tag}
          </span>

          <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight text-[#171A1A] transition-colors duration-300 group-hover:text-[#003B36]">
            {service.title}
          </h3>

          <p className="mt-2 text-xs font-medium text-[#929A96]">
            {service.subtitle}
          </p>

          <p className="mt-3 text-sm leading-6 text-[#696F70]">
            {service.description}
          </p>
        </div>

        <div className="relative mt-5 space-y-3">
          {visibleFeatures.map((feature) => (
            <div key={feature} className="flex items-start gap-3">
              <span
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                style={{
                  backgroundColor: `${service.color}12`,
                  color: service.color,
                }}
              >
                <CheckCircle2 size={13} />
              </span>
              <span className="text-xs leading-5 text-[#626B67]">{feature}</span>
            </div>
          ))}
        </div>

        {service.features.length > 3 && (
          <button
            type="button"
            onClick={() => setExpanded((current) => !current)}
            aria-expanded={expanded}
            className="relative mt-4 inline-flex w-fit items-center gap-2 text-xs font-bold text-[#6425E8] transition-colors hover:text-[#003B36]"
          >
            {expanded ? "Show less" : "Show more"}
            <ChevronRight
              size={14}
              className={`transition-transform duration-300 ${
                expanded ? "-rotate-90" : "rotate-90"
              }`}
            />
          </button>
        )}

        <div className="relative mt-auto pt-6">
          <div className="mb-5 h-px bg-[#E7EBE8] transition-colors group-hover:bg-[#003B36]/20" />

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#003B36] transition-all duration-300 group-hover:gap-4 group-hover:text-[#6425E8]"
          >
            Discuss this service
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </motion.article>
    </StaggerItem>
  );
}

export default function Services() {
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Website Project Inquiry - ${form.service || "General Inquiry"}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\n` +
        `Phone: ${form.phone}\n` +
        `Email: ${form.email}\n` +
        `Service: ${form.service}\n\n` +
        `Project Details:\n${form.message}`
    );

    window.location.href =
      `mailto:sachindeveloper63@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="relative overflow-clip bg-white text-[#171A1A]">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#F5F7F5] px-4 pb-20 pt-32 sm:px-6 sm:pt-36 md:px-10 md:pb-28 md:pt-32">
        <div className="pointer-events-none absolute inset-0 opacity-[0.35]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(#003B36 0.7px, transparent 0.7px)",
              backgroundSize: "25px 25px",
              maskImage:
                "linear-gradient(to bottom, black, transparent 80%)",
            }}
          />
        </div>

        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -22, 0], rotate: [0, 10, 0] }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#6425E8]/[0.09] blur-[90px]"
        />

        <motion.div
          aria-hidden="true"
          animate={{ y: [0, 20, 0], x: [0, 15, 0] }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -bottom-36 -left-24 h-96 w-96 rounded-full bg-[#D7263D]/[0.07] blur-[100px]"
        />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.13 },
              },
            }}
            className="mx-auto max-w-4xl text-center"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.65, ease },
                },
              }}
              className="mb-9 flex items-center justify-center gap-2 text-xs font-medium text-[#929A96]"
            >
              <Link to="/" className="transition hover:text-[#6425E8]">
                Home
              </Link>
              <ChevronRight size={13} />
              <span className="font-semibold text-[#003B36]">Services</span>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.65, ease },
                },
              }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#003B36]/15 bg-white/80 px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.23em] text-[#003B36] shadow-sm backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6425E8] opacity-40" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6425E8]" />
                </span>
                Digital Solutions & Development
              </span>
            </motion.div>

            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.85, ease },
                },
              }}
              className="mt-8 text-[42px] font-semibold leading-[1.08] tracking-[-0.055em] text-[#171A1A] sm:text-5xl md:text-7xl"
            >
              Ideas Into Digital
              <span className="relative mt-2 block text-[#003B36]">
                Experiences
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    delay: 0.8,
                    duration: 0.9,
                    ease,
                  }}
                  className="absolute -bottom-3 left-1/2 h-[5px] w-28 -translate-x-1/2 origin-left rounded-full bg-[#6425E8]"
                />
              </span>
              <span className="mt-5 block text-2xl font-medium tracking-[-0.035em] text-[#929A96] sm:text-3xl md:text-4xl">
                Built Around Your Business.
              </span>
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease },
                },
              }}
              className="mx-auto mt-9 max-w-2xl text-sm leading-8 text-[#696F70] md:text-base"
            >
              From professional business websites to modern e-commerce
              platforms, I create thoughtful, responsive and user-friendly
              digital experiences that help businesses move forward.
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease },
                },
              }}
              className="mt-9 flex flex-wrap justify-center gap-3"
            >
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#003B36] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#003B36]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#07564E] hover:shadow-xl"
              >
                Start a Project
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                to="/portfolio"
                className="group inline-flex items-center gap-3 rounded-full border border-[#003B36]/15 bg-white px-7 py-4 text-sm font-semibold text-[#003B36] transition-all duration-300 hover:-translate-y-1 hover:border-[#003B36]/40 hover:shadow-lg"
              >
                Explore My Work
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </motion.div>

       <motion.div
  variants={{
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8, ease },
    },
  }}
  className="mt-12 flex flex-col items-center justify-center gap-3 border-t border-[#003B36]/10 pt-6 sm:mt-14 sm:flex-row sm:flex-wrap sm:gap-5 sm:pt-7"
>
  {[
    "Thoughtful Design",
    "Responsive Development",
    "Business-Focused Solutions",
  ].map((item) => (
    <div
      key={item}
      className="flex w-[260px] items-center justify-center gap-3 rounded-xl border border-[#003B36]/10 bg-white/80 px-4 py-3 text-center text-xs font-medium text-[#696F70] shadow-sm sm:w-[230px]"
    >
      <CheckCircle2
        size={16}
        className="shrink-0 text-[#6425E8]"
      />
      <span>{item}</span>
    </div>
  ))}
</motion.div>
          </motion.div>

          {/* HERO FLOATING INFO */}
          <Reveal delay={0.3} className="mx-auto mt-16 max-w-5xl">
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                {
                  icon: MonitorSmartphone,
                  title: "Responsive First",
                  desc: "Designed for every screen",
                },
                {
                  icon: MousePointer2,
                  title: "User Focused",
                  desc: "Intuitive digital experiences",
                },
                {
                  icon: ShieldCheck,
                  title: "Quality Driven",
                  desc: "Care in every detail",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-4 rounded-2xl border border-white bg-white/75 p-5 shadow-sm backdrop-blur-xl"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#003B36]/[0.07] text-[#003B36]">
                      <Icon size={21} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#171A1A]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs text-[#929A96]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Reveal>
                <div className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.23em] text-[#6425E8]">
                  <span className="h-px w-7 bg-[#6425E8]" />
                  What I Offer
                </div>
                <h2 className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#171A1A] sm:text-4xl md:text-[46px]">
                  Solutions That Help
                  <span className="block text-[#003B36]">
                    Your Business Grow.
                  </span>
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-8 text-[#696F70] md:text-base">
                  A complete range of modern web development services to
                  establish, improve and grow your digital presence.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.15}>
              <Link
                to="/contact"
                className="group inline-flex w-fit items-center gap-3 rounded-full border border-[#003B36]/15 px-6 py-3.5 text-xs font-bold text-[#003B36] transition-all hover:border-[#003B36] hover:bg-[#003B36] hover:text-white"
              >
                Let's Talk
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </Reveal>
          </div>

          <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.number} service={service} />
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* DARK EXPERTISE SECTION */}
      <section className="relative isolate overflow-hidden bg-[#062B2D] px-5 py-20 md:px-10 md:py-28">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#6425E8]/15 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-48 -left-40 h-[500px] w-[500px] rounded-full bg-[#D7263D]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="My Expertise"
            title="Where Technology Meets Creativity."
            description="Combining modern development technologies with thoughtful design to create websites that look great and work smoothly."
            light
          />

          <StaggerGroup className="grid gap-4 sm:grid-cols-2">
            {expertise.map((item) => {
              const Icon = item.icon;

              return (
                <StaggerItem key={item.number}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="group relative h-full overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.045] p-7 backdrop-blur-xl transition-all duration-300 hover:border-white/25 hover:bg-white/[0.075] sm:p-9"
                  >
                    <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/[0.025] transition-transform duration-700 group-hover:scale-150" />

                    <div className="relative flex items-center justify-between">
                      <div
                        className="flex h-14 w-14 items-center justify-center rounded-2xl"
                        style={{
                          color:
                            item.color === C.red
                              ? "#F27B89"
                              : item.color === C.purple
                                ? "#B7A1FF"
                                : "#71C6B9",
                          backgroundColor: `${item.color}20`,
                        }}
                      >
                        <Icon size={25} />
                      </div>

                      <span className="font-mono text-xs tracking-widest text-white/30">
                        / {item.number}
                      </span>
                    </div>

                    <h3 className="relative mt-7 text-xl font-semibold text-white">
                      {item.title}
                    </h3>

                    <p className="relative mt-3 max-w-md text-sm leading-7 text-white/55">
                      {item.description}
                    </p>

                    <div className="relative mt-7 h-px w-12 bg-[#B7A1FF]/70 transition-all duration-500 group-hover:w-24" />
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* WHY WORK WITH ME */}
      <section className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal direction="left">
            <div className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.23em] text-[#6425E8]">
              <span className="h-px w-7 bg-[#6425E8]" />
              Why Work With Me
            </div>

            <h2 className="text-3xl font-semibold leading-[1.15] tracking-[-0.045em] text-[#171A1A] sm:text-4xl md:text-[46px]">
              More Than Just
              <span className="block text-[#003B36]">A Website.</span>
              <span className="mt-2 block text-[#929A96]">
                A Better Experience.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#696F70] md:text-base">
              Every project deserves attention to its goals, audience, and
              details. My focus is on creating websites that combine visual
              quality with useful functionality.
            </p>

            <div className="mt-9 space-y-5">
              {[
                "Designs aligned with your business identity.",
                "Responsive experiences across screen sizes.",
                "Clean development and practical functionality.",
                "Clear communication throughout the project.",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease,
                  }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#003B36]/10 text-[#003B36]">
                    <CheckCircle2 size={15} />
                  </span>
                  <p className="text-sm leading-6 text-[#696F70]">{item}</p>
                </motion.div>
              ))}
            </div>

            <Link
              to="/contact"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#003B36] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#07564E] hover:shadow-xl hover:shadow-[#003B36]/15"
            >
              Let's Discuss Your Idea
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </Reveal>

          <Reveal direction="right" delay={0.12}>
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -right-4 -top-4 h-32 w-32 rounded-[30px] bg-[#6425E8]/10" />
              <div className="absolute -bottom-5 -left-5 h-36 w-36 rounded-full border border-[#003B36]/10" />

              <div className="relative overflow-hidden rounded-[30px] border border-[#E7EBE8] bg-[#F5F7F5] p-2 shadow-[0_25px_80px_rgba(0,59,54,0.10)]">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1100&q=85"
                  alt="Website analytics and digital business workspace"
                  className="h-[320px] w-full rounded-[24px] object-cover sm:h-[430px]"
                  loading="lazy"
                />

                <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/60 bg-white/90 p-5 shadow-xl backdrop-blur-xl sm:inset-x-7 sm:bottom-7">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#003B36]/10 text-[#003B36]">
                      <ShieldCheck size={24} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-[#171A1A]">
                        Quality Comes First
                      </p>
                      <p className="mt-1 text-xs text-[#696F70]">
                        Every detail matters.
                      </p>
                    </div>

                    <CheckCircle2
                      size={20}
                      className="ml-auto text-[#6425E8]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROCESS */}
      <section className="relative overflow-hidden bg-[#F5F7F5] px-5 py-20 md:px-10 md:py-28">
        <div className="pointer-events-none absolute -left-40 top-1/3 h-80 w-80 rounded-full bg-[#6425E8]/[0.06] blur-[90px]" />

        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="How I Work"
            title="From First Idea to Final Launch."
            description="A clear and organized process helps keep every project moving in the right direction."
          />

          <div className="relative">
            <div className="absolute left-[27px] top-10 hidden h-[calc(100%-80px)] w-px bg-gradient-to-b from-[#003B36]/30 via-[#6425E8]/30 to-[#D7263D]/30 md:left-1/2 md:block" />

            <div className="grid gap-5 md:grid-cols-3">
              {process.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Reveal key={item.number} delay={index * 0.13}>
                    <motion.article
                      whileHover={{ y: -7 }}
                      className="group relative h-full rounded-[26px] border border-[#E7EBE8] bg-white p-7 shadow-sm transition-all duration-300 hover:border-[#003B36]/25 hover:shadow-xl hover:shadow-[#003B36]/[0.06] sm:p-8"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-5xl font-semibold tracking-tighter text-[#003B36]/10">
                          {item.number}
                        </span>

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#003B36]/[0.07] text-[#003B36] transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-[#6425E8]/10 group-hover:text-[#6425E8]">
                          <Icon size={24} />
                        </div>
                      </div>

                      <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.18em] text-[#6425E8]">
                        {item.detail}
                      </p>

                      <h3 className="mt-3 text-xl font-semibold text-[#171A1A]">
                        {item.title}
                      </h3>

                      <p className="mt-4 text-sm leading-7 text-[#696F70]">
                        {item.description}
                      </p>

                      <div className="mt-8 flex items-center gap-2 text-xs font-semibold text-[#003B36]">
                        <span className="h-px w-7 bg-[#D7263D] transition-all duration-500 group-hover:w-12" />
                        Step {item.number}
                      </div>
                    </motion.article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* INQUIRY */}
      <section className="relative overflow-hidden px-5 py-20 md:px-10 md:py-28">
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#6425E8]/[0.045] blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-start gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal direction="left">
            <div className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.23em] text-[#6425E8]">
              <span className="h-px w-7 bg-[#6425E8]" />
              Let's Work Together
            </div>

            <h2 className="text-3xl font-semibold leading-[1.15] tracking-[-0.045em] text-[#171A1A] sm:text-4xl md:text-[46px]">
              Have a Project
              <span className="block text-[#003B36]">In Mind?</span>
              <span className="mt-2 block text-[#929A96]">
                Let's Make It Happen.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#696F70] md:text-base">
              Tell me about your website requirements. Whether you need a new
              website or want to improve an existing one, let's discuss the
              right solution.
            </p>

            <div className="mt-10 space-y-4">
              <a
                href="tel:+916386612776"
                className="group flex items-center gap-4 rounded-2xl border border-[#E7EBE8] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#003B36]/25 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#003B36]/[0.07] text-[#003B36] transition-transform group-hover:scale-110">
                  <Phone size={20} />
                </div>

                <div>
                  <p className="text-xs text-[#929A96]">Call Me</p>
                  <p className="mt-1 text-sm font-semibold text-[#171A1A]">
                    +91 6386612776
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="ml-auto text-[#003B36] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              <a
                href="mailto:sachindeveloper63@gmail.com"
                className="group flex items-center gap-4 rounded-2xl border border-[#E7EBE8] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#6425E8]/25 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#6425E8]/[0.07] text-[#6425E8] transition-transform group-hover:scale-110">
                  <Mail size={20} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-[#929A96]">Email Me</p>
                  <p className="mt-1 break-all text-sm font-semibold text-[#171A1A]">
                    sachindeveloper63@gmail.com
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="ml-auto shrink-0 text-[#003B36] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3 rounded-2xl bg-[#F5F7F5] p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#003B36]/10 text-[#003B36]">
                <MessageCircleIcon />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#171A1A]">
                  Have questions?
                </p>
                <p className="mt-1 text-xs text-[#696F70]">
                  Share your idea and let's discuss it.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="relative overflow-hidden rounded-[28px] border border-[#E7EBE8] bg-white p-6 shadow-[0_25px_80px_rgba(0,59,54,0.07)] sm:p-9"
            >
              <div className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-[#003B36] via-[#6425E8] to-[#D7263D]" />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6425E8]">
                    Project Inquiry
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#171A1A]">
                    Tell Me About Your Project.
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#929A96]">
                    A few details are all we need to get started.
                  </p>
                </div>

                <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#003B36]/[0.07] text-[#003B36] sm:flex">
                  <Send size={21} />
                </div>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="service-name"
                    className="mb-2 block text-xs font-semibold text-[#171A1A]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="service-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    autoComplete="name"
                    required
                    className="w-full rounded-xl border border-[#E7EBE8] bg-[#F8FAF8] px-4 py-3.5 text-sm text-[#171A1A] outline-none transition-all placeholder:text-[#A6ADA9] focus:border-[#6425E8]/50 focus:bg-white focus:ring-0"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service-phone"
                    className="mb-2 block text-xs font-semibold text-[#171A1A]"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="service-phone"
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    autoComplete="tel"
                    required
                    className="w-full rounded-xl border border-[#E7EBE8] bg-[#F8FAF8] px-4 py-3.5 text-sm text-[#171A1A] outline-none transition-all placeholder:text-[#A6ADA9] focus:border-[#6425E8]/50 focus:bg-white focus:ring-0"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="service-email"
                    className="mb-2 block text-xs font-semibold text-[#171A1A]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="service-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    autoComplete="email"
                    required
                    className="w-full rounded-xl border border-[#E7EBE8] bg-[#F8FAF8] px-4 py-3.5 text-sm text-[#171A1A] outline-none transition-all placeholder:text-[#A6ADA9] focus:border-[#6425E8]/50 focus:bg-white focus:ring-0"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="service-type"
                    className="mb-2 block text-xs font-semibold text-[#171A1A]"
                  >
                    Select a Service *
                  </label>
                  <select
                    id="service-type"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-[#E7EBE8] bg-[#F8FAF8] px-4 py-3.5 text-sm text-[#171A1A] outline-none transition-all focus:border-[#6425E8]/50 focus:bg-white focus:ring-0"
                  >
                    <option value="">Choose a service</option>
                    {services.map((service) => (
                      <option key={service.number} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="service-message"
                    className="mb-2 block text-xs font-semibold text-[#171A1A]"
                  >
                    Tell Me About Your Project *
                  </label>
                  <textarea
                    id="service-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your project, goals and requirements..."
                    rows={5}
                    required
                    className="w-full resize-none rounded-xl border border-[#E7EBE8] bg-[#F8FAF8] px-4 py-3.5 text-sm leading-7 text-[#171A1A] outline-none transition-all placeholder:text-[#A6ADA9] focus:border-[#6425E8]/50 focus:bg-white focus:ring-0"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#003B36] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#07564E] hover:shadow-xl hover:shadow-[#003B36]/15"
              >
                Send Project Inquiry
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <p className="mt-4 text-center text-[11px] text-[#929A96]">
                This form opens your default email application.
              </p>
            </form>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-white px-5 py-16 sm:px-8 md:py-20">
        <Reveal>
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] border border-[#E7EBE8] bg-[#F5F7F5] px-6 py-14 text-center sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#D9C8AE]/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#D7263D]/[0.07] blur-3xl" />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#003B36]/10 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#07564E] sm:text-xs">
                <Sparkles size={14} />
                Your Next Project Starts Here
              </span>

              <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.03em] text-[#171A1A] sm:text-4xl lg:text-5xl">
                Ready to Build
                <span className="block text-[#003B36]">
                  Something Great?
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#696F70] sm:text-base">
                Have a business idea or a website project in mind?
                Let's turn your vision into a modern digital experience
                that represents your brand and helps your business grow.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#003B36] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#07564E] hover:shadow-xl"
                >
                  Let's Talk
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <Link
                  to="/portfolio"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#003B36]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#003B36] transition-all duration-300 hover:-translate-y-1 hover:border-[#003B36]/40 hover:shadow-md"
                >
                  Explore My Work
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

function MessageCircleIcon() {
  return <Command size={19} />;
}
