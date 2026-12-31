
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  Globe,
  Clock,
  Sparkles,
  CheckCircle2,
  Code2,
  ChevronDown,
} from "lucide-react";
import contactService from "../services/contactService";

// =====================================
// FORM DATA
// =====================================

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const services = [
  "Business Website",
  "Portfolio Website",
  "E-commerce Website",
  "Landing Page",
  "Custom Web Application",
  "Website Redesign",
  "Other",
];

// =====================================
// ANIMATIONS
// =====================================

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

// =====================================
// CONTACT INFORMATION
// =====================================

const contactItems = [
  {
    title: "Contact Number",
    value: "+91 6386612776",
    detail: "Let's discuss your next project.",
    icon: Phone,
    href: "tel:+916386612776",
  },
  {
    title: "Location",
    value: "New Delhi, India",
    detail: "Available for projects worldwide.",
    icon: MapPin,
    href: "https://www.google.com/maps/search/?api=1&query=New+Delhi+India",
    external: true,
  },
  {
    title: "Email Address",
    value: "sachindeveloper63@gmail.com",
    detail: "Send your project requirements anytime.",
    icon: Mail,
    href: "mailto:sachindeveloper63@gmail.com",
  },
];

const features = [
  "Professional Solutions",
  "Responsive Websites",
  "Worldwide Projects",
];

// =====================================
// SECTION HEADING
// =====================================

function SectionHeading({ eyebrow, title, description, center = false }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#003B36] sm:text-xs">
        <span className="h-1.5 w-1.5 rounded-full bg-[#D7263D]" />
        {eyebrow}
      </span>

      <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#171A1A] sm:text-4xl lg:text-[44px]">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-sm leading-7 text-[#696F70] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

// =====================================
// CONTACT CARD
// =====================================

function ContactCard({ item }) {
  const Icon = item.icon;

  return (
    <motion.a
      variants={fadeUp}
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noreferrer" : undefined}
      whileHover={{ y: -5 }}
      className="group flex min-w-0 flex-col rounded-2xl border border-[#E7EBE8] bg-white p-5 transition duration-300 hover:border-[#07564E]/40 hover:shadow-[0_16px_40px_rgba(0,59,54,0.08)] sm:rounded-3xl sm:p-7"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#003B36]/[0.07] text-[#003B36] transition duration-300 group-hover:bg-[#003B36] group-hover:text-white">
        <Icon size={21} strokeWidth={1.7} />
      </div>

      <h3 className="mt-6 text-xs font-semibold text-[#696F70]">
        {item.title}
      </h3>

      <p className="mt-2 break-words text-base font-bold leading-6 text-[#171A1A] sm:text-lg">
        {item.value}
      </p>

      <p className="mt-2 text-xs leading-6 text-[#858B89]">
        {item.detail}
      </p>

      <div className="mt-5 flex items-center gap-2 text-xs font-bold text-[#003B36]">
        Get in touch
        <ArrowUpRight
          size={15}
          className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </div>
    </motion.a>
  );
}

// =====================================
// MAIN CONTACT PAGE
// =====================================

export default function Contact() {
  const [form, setForm] = useState(initialForm);

  const [submitState, setSubmitState] = useState({
    loading: false,
    message: "",
    error: false,
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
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
      const { data } = await contactService.submit({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        service: form.subject,
        message: form.message.trim(),
      });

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

  const inputClass =
    "w-full min-w-0 rounded-xl border border-[#E7EBE8] bg-[#F8F9F8] px-4 py-3.5 text-sm text-[#171A1A] outline-none transition placeholder:text-[#A0A5A2] hover:border-[#B7C8C1] focus:border-[#07564E] focus:outline-none focus:ring-0";

  return (
    <main className="overflow-hidden bg-white text-[#171A1A]">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="relative overflow-hidden bg-[#F5F7F5] px-4 pb-20 pt-32 sm:px-6 sm:pb-24 sm:pt-36 md:px-8 md:pb-28 lg:pt-36">

        {/* Background decoration */}

        <div className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rounded-full bg-[#003B36]/10 blur-3xl sm:h-96 sm:w-96" />

        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-[#D7263D]/[0.06] blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          {/* Breadcrumb */}

          <motion.nav
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs font-medium text-[#858B89] sm:mb-10 sm:text-sm"
          >
            <Link to="/" className="transition hover:text-[#003B36]">
              Home
            </Link>

            <span>/</span>

            <span className="font-semibold text-[#171A1A]">
              Contact
            </span>
          </motion.nav>

          <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-12">

            {/* HERO CONTENT */}

            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="min-w-0"
            >
              <motion.div variants={fadeUp}>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E7EBE8] bg-white px-4 py-2 text-xs font-bold text-[#003B36] shadow-sm">
                  <Sparkles size={15} className="text-[#D7263D]" />
                  Get in Touch
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="mt-7 text-[clamp(2.2rem,8vw,3.75rem)] font-bold leading-[1.12] tracking-tight text-[#171A1A]"
              >
                Let's Talk About

                <span className="mt-2 block text-[#003B36]">
                  Your Next Big Idea.
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 max-w-xl text-sm leading-7 text-[#696F70] sm:text-base sm:leading-8"
              >
                Have a website idea or a business that needs a stronger
                online presence? Let's discuss your goals and build a
                digital solution that works for your business.
              </motion.p>

              {/* HERO BUTTONS */}

              <motion.div
                variants={fadeUp}
                className="mt-8 flex flex-col gap-3 min-[420px]:flex-row"
              >
                <a
                  href="#contact-form"
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#003B36] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#003B36]/15 transition duration-300 hover:-translate-y-1 hover:bg-[#07564E] hover:shadow-xl"
                >
                  Let's Talk
                  <ArrowUpRight size={17} />
                </a>

                <Link
                  to="/services"
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#E7EBE8] bg-white px-7 py-3.5 text-sm font-semibold text-[#171A1A] transition duration-300 hover:-translate-y-1 hover:border-[#003B36]/40 hover:text-[#003B36]"
                >
                  Explore Services
                  <ArrowRight size={17} />
                </Link>
              </motion.div>

              {/* MOBILE PREMIUM FEATURE CARDS */}

              <motion.div
                variants={fadeUp}
                className="mt-9 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-3"
              >
                {features.map((item) => (
                  <div
                    key={item}
                    className="flex min-h-[54px] w-full items-center gap-3 rounded-xl border border-[#E7EBE8] bg-white px-4 py-3 shadow-sm transition duration-300 hover:border-[#07564E]/30 hover:bg-[#F5F7F5] sm:min-h-[62px] sm:px-3 lg:px-4"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#003B36]/10 text-[#003B36]">
                      <CheckCircle2 size={16} strokeWidth={2} />
                    </span>

                    <span className="min-w-0 text-xs font-semibold leading-5 text-[#303936] sm:text-[11px] lg:text-xs">
                      {item}
                    </span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* HERO IMAGE COMPOSITION */}

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeRight}
              className="relative mx-auto w-full max-w-xl pb-12 pr-2 sm:pb-14 sm:pr-5 lg:mx-0 lg:max-w-none"
            >
              <div className="pointer-events-none absolute -right-2 -top-5 h-24 w-24 rounded-full border border-[#003B36]/30 sm:h-28 sm:w-28" />

              <div className="pointer-events-none absolute -bottom-2 -left-4 h-32 w-32 rounded-full bg-[#D7263D]/[0.07] blur-2xl" />

              {/* Main image */}

              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.35 }}
                className="relative z-10 overflow-hidden rounded-[1.6rem] border-[6px] border-white bg-white shadow-[0_25px_70px_rgba(23,26,26,0.13)] sm:rounded-[2rem] sm:border-[7px]"
              >
                <img
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"
                  alt="Bright modern creative workspace"
                  className="h-[290px] w-full object-cover sm:h-[400px] lg:h-[470px]"
                  fetchPriority="high"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#171A1A]/75 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-7">
                  <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/75 sm:text-[10px]">
                    Creative Digital Solutions
                  </span>

                  <h2 className="mt-2 text-xl font-bold sm:text-3xl">
                    Your Vision. Our Expertise.
                  </h2>

                  <p className="mt-2 max-w-xs text-xs leading-6 text-white/80 sm:text-sm">
                    Let's create something meaningful for your business.
                  </p>
                </div>
              </motion.div>

              {/* Floating laptop card */}

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-1 -left-1 z-20 w-[52%] overflow-hidden rounded-xl border-4 border-white bg-white shadow-xl sm:-left-5 sm:w-[48%] sm:rounded-2xl sm:border-[5px]"
              >
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&q=85"
                  alt="Laptop showing a web development workspace"
                  className="h-20 w-full object-cover sm:h-32"
                  loading="lazy"
                />

                <div className="flex items-center gap-2 px-2.5 py-2.5 sm:px-4 sm:py-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#003B36]/10 text-[#003B36]">
                    <Code2 size={15} />
                  </span>

                  <div className="min-w-0">
                    <p className="truncate text-[10px] font-bold text-[#171A1A] sm:text-xs">
                      Web Development
                    </p>

                    <p className="mt-0.5 text-[9px] text-[#696F70] sm:text-[10px]">
                      Built around your goals
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Availability card */}

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute -right-1 bottom-10 z-20 rounded-xl border border-[#E7EBE8] bg-white p-2.5 shadow-lg sm:-right-2 sm:bottom-16 sm:rounded-2xl sm:p-4"
              >
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#003B36]/10 text-[#003B36] sm:h-9 sm:w-9">
                    <CheckCircle2 size={17} />
                  </span>

                  <div>
                    <p className="text-[9px] font-bold text-[#171A1A] sm:text-xs">
                      Available for Projects
                    </p>

                    <p className="mt-1 text-[9px] text-[#696F70] sm:text-[10px]">
                      Let's collaborate
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================
          CONTACT INFORMATION
      ===================================== */}

      <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 md:px-8">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <SectionHeading
              eyebrow="Contact Information"
              title="We'd Love to Hear From You."
              description="Have a question or a project in mind? Reach out using any of the contact details below."
            />
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
          >
            {contactItems.map((item) => (
              <ContactCard key={item.title} item={item} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* =====================================
          CONTACT FORM
      ===================================== */}

      <section
        id="contact-form"
        className="scroll-mt-24 bg-[#F5F7F5] px-4 py-20 sm:px-6 sm:py-24 md:px-8"
      >
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mb-10 sm:mb-12"
          >
            <SectionHeading
              eyebrow="Let's Connect"
              title="Let's Discuss Your Project."
              description="Tell me what you have in mind. Share your requirements and let's work towards the right solution for your business."
            />
          </motion.div>

          <div className="grid items-stretch gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-7">

            {/* LEFT INFORMATION PANEL */}

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              variants={fadeLeft}
              className="flex min-w-0 flex-col rounded-2xl border border-[#E7EBE8] bg-white p-5 shadow-[0_15px_45px_rgba(23,26,26,0.04)] sm:rounded-3xl sm:p-8 lg:p-9"
            >
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E7EBE8] bg-[#F5F7F5] px-4 py-2 text-xs font-semibold text-[#003B36]">
                  <Sparkles size={14} />
                  Let's Work Together
                </span>

                <h3 className="mt-6 text-2xl font-bold leading-snug text-[#171A1A] sm:mt-7 sm:text-3xl">
                  Have a project in mind?

                  <span className="mt-1 block text-[#003B36]">
                    Let's make it happen.
                  </span>
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#696F70]">
                  Whether you need a business website, e-commerce store,
                  portfolio, or a custom web application, I'm ready to help
                  bring your idea to life.
                </p>
              </div>

              <div className="mt-8 space-y-6">

            <a
  href="tel:+916386612776"
  className="group flex min-w-0 items-center gap-4"
>
  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#003B36]/10 text-[#003B36] transition group-hover:bg-[#003B36] group-hover:text-white">
    <Phone size={19} />
  </div>

  <div className="min-w-0">
    <p className="text-xs text-[#858B89]">
      Direct Contact
    </p>

    <p className="mt-1 text-sm font-semibold text-[#171A1A]">
      +91 6386612776
    </p>
  </div>
</a>

                <a
  href="https://wa.me/916306413314"
  target="_blank"
  rel="noopener noreferrer"
  className="group flex min-w-0 items-center gap-4"
>
  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#003B36]/10 text-[#003B36] transition group-hover:bg-[#003B36] group-hover:text-white">
    <MessageCircle size={19} />
  </div>

  <div className="min-w-0">
    <p className="text-xs text-[#858B89]">WhatsApp</p>
    <p className="mt-1 text-sm font-semibold text-[#171A1A]">
      +91 6306413314
    </p>
  </div>
</a>

                <a
                  href="mailto:sachindeveloper63@gmail.com"
                  className="group flex min-w-0 items-center gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#003B36]/10 text-[#003B36] transition group-hover:bg-[#003B36] group-hover:text-white">
                    <Mail size={19} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#858B89]">
                      Email Address
                    </p>

                    <p className="mt-1 break-all text-sm font-semibold text-[#171A1A]">
                      sachindeveloper63@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#003B36]/10 text-[#003B36]">
                    <Clock size={19} />
                  </div>

                  <div>
                    <p className="text-xs text-[#858B89]">
                      Project Enquiries
                    </p>

                    <p className="mt-1 text-sm font-semibold text-[#171A1A]">
                      Available for new projects
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-9">
                <div className="rounded-2xl border border-[#E7EBE8] bg-[#F5F7F5] p-4 sm:p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#003B36]">
                      <Globe size={19} />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-[#171A1A]">
                        Working Worldwide
                      </p>

                      <p className="mt-1 text-xs text-[#696F70]">
                        Based in New Delhi, India
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT FORM PANEL */}

            <motion.form
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              variants={fadeRight}
              onSubmit={handleSubmit}
              className="flex min-w-0 flex-col rounded-2xl border border-[#E7EBE8] bg-white p-5 shadow-[0_15px_45px_rgba(23,26,26,0.04)] sm:rounded-3xl sm:p-7 lg:p-9"
            >
              <div className="mb-7">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#003B36] sm:text-xs">
                  Project Enquiry
                </span>

                <h3 className="mt-2 text-2xl font-bold text-[#171A1A]">
                  Send Me a Message
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#696F70]">
                  Fill out the form below and share your project requirements.
                </p>
              </div>

              <div className="grid min-w-0 gap-x-5 gap-y-5 sm:grid-cols-2">

                {/* NAME */}

                <div className="min-w-0">
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-bold text-[#171A1A] sm:text-sm"
                  >
                    Your Name <span className="text-[#D7263D]">*</span>
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={100}
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={inputClass}
                  />
                </div>

                {/* EMAIL */}

                <div className="min-w-0">
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-bold text-[#171A1A] sm:text-sm"
                  >
                    Email Address <span className="text-[#D7263D]">*</span>
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    maxLength={150}
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={inputClass}
                  />
                </div>

                {/* PHONE */}

                <div className="min-w-0">
                  <label
                    htmlFor="contact-phone"
                    className="mb-2 block text-xs font-bold text-[#171A1A] sm:text-sm"
                  >
                    Phone Number <span className="text-[#D7263D]">*</span>
                  </label>

                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    required
                    maxLength={20}
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className={inputClass}
                  />
                </div>

                {/* SERVICE DROPDOWN */}

                <div className="min-w-0">
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-xs font-bold text-[#171A1A] sm:text-sm"
                  >
                    Project Type <span className="text-[#D7263D]">*</span>
                  </label>

                  <div className="relative">
                    <select
                      id="contact-subject"
                      name="subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      className={`${inputClass} cursor-pointer appearance-none pr-11`}
                    >
                      <option value="" disabled>
                        Select a service
                      </option>

                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>

                    <ChevronDown
                      size={17}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#696F70]"
                    />
                  </div>
                </div>

                {/* MESSAGE */}

                <div className="min-w-0 sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs font-bold text-[#171A1A] sm:text-sm"
                  >
                    Tell Us About Your Project{" "}
                    <span className="text-[#D7263D]">*</span>
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    maxLength={5000}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your project, requirements, and goals..."
                    className={`${inputClass} min-h-[130px] resize-y leading-7`}
                  />

                  <p className="mt-2 text-right text-[10px] text-[#858B89]">
                    {form.message.length}/5000
                  </p>
                </div>
              </div>

              {/* SUBMIT */}

              <div className="mt-2 border-t border-[#E7EBE8] pt-6">
                <button
                  type="submit"
                  disabled={submitState.loading}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#003B36] px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-[#003B36]/10 transition duration-300 hover:-translate-y-0.5 hover:bg-[#07564E] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {submitState.loading ? "Sending..." : "Send Message"}

                  <Send size={16} />
                </button>

                <p
                  className={`mt-4 text-xs leading-6 ${
                    submitState.error
                      ? "text-[#D7263D]"
                      : submitState.message
                        ? "text-[#07564E]"
                        : "text-[#858B89]"
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {submitState.message ||
                    "Your enquiry will be submitted to the website administrator."}
                </p>
              </div>
            </motion.form>
          </div>
        </div>
      </section>

      {/* =====================================
          SERVICES CTA
      ===================================== */}

      <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#E7EBE8] bg-[#F5F7F5] px-5 py-12 sm:px-10 sm:py-16 lg:px-12"
        >
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#003B36]/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#D7263D]/[0.06] blur-3xl" />

          <div className="relative mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#003B36] shadow-sm">
              <Globe size={22} />
            </div>

            <span className="mt-6 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#003B36] sm:text-xs">
              Let's Work Together
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#171A1A] sm:text-4xl">
              Start Your Website Project.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#696F70] sm:text-base">
              Tell me about your project and let's create a professional
              online presence that helps your business move forward.
            </p>

            <Link
              to="/services"
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#003B36] px-7 py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#07564E]"
            >
              Explore Our Services
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* =====================================
          FINAL CTA
      ===================================== */}

      <section className="bg-[#F5F7F5] px-4 py-16 sm:px-6 sm:py-20 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mx-auto max-w-7xl rounded-3xl border border-[#E7EBE8] bg-white px-5 py-12 text-center shadow-[0_15px_45px_rgba(23,26,26,0.04)] sm:px-10 sm:py-16"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#003B36]/10 text-[#003B36]">
            <Sparkles size={22} />
          </div>

          <h2 className="mt-6 text-3xl font-bold leading-tight text-[#171A1A] sm:text-4xl">
            Let's Build Something Great.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#696F70] sm:text-base">
            From business websites and landing pages to e-commerce solutions
            and custom web applications, let's create a digital experience
            that represents your business.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 min-[420px]:flex-row">
            <a
              href="#contact-form"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#003B36] px-7 py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#07564E]"
            >
              Get Started
              <ArrowUpRight size={17} />
            </a>

            <Link
              to="/services"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#E7EBE8] px-7 py-4 text-sm font-bold text-[#171A1A] transition duration-300 hover:border-[#003B36] hover:text-[#003B36]"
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
