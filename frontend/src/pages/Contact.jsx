
import { useState } from "react";
import contactService from "../services/contactService";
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
} from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

// =====================================
// ANIMATIONS
// =====================================

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -45 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 45, scale: 0.96 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.1,
    },
  },
};

// =====================================
// CONTACT INFORMATION
// =====================================

const contactItems = [
  {
    title: "Contact at",
    value: "+91 6386612776",
    detail: "Let's discuss your project",
    icon: Phone,
    href: "tel:+916386612776",
  },
  {
    title: "Our Location",
    value: "New Delhi, India",
    detail: "Available for projects worldwide",
    icon: MapPin,
    href: "https://www.google.com/maps/search/?api=1&query=New+Delhi+India",
    external: true,
  },
  {
    title: "Our Email",
    value: "sachindeveloper63@gmail.com",
    detail: "Email us anytime",
    icon: Mail,
    href: "mailto:sachindeveloper63@gmail.com",
  },
];

// =====================================
// SECTION HEADING
// =====================================

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#003B36]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#D7263D]" />
        {eyebrow}
      </span>

      <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#171A1A] sm:text-4xl">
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
      const { data } = await contactService.submit({
        name: form.name,
        email: form.email,
        phone: form.phone,
        service: form.subject,
        message: form.message,
      });

      setSubmitState({
        loading: false,
        message:
          data.message ||
          "Your enquiry has been sent successfully.",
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
    "w-full rounded-xl border border-[#E7EBE8] bg-[#F8F9F8] px-4 py-3.5 text-sm text-[#171A1A] outline-none transition placeholder:text-[#A0A5A2] hover:border-[#B7C8C1] focus:border-[#07564E]";

  return (
    <div className="overflow-hidden bg-white text-[#171A1A]">

      {/* =====================================
          HERO
      ===================================== */}

      <section className="relative overflow-hidden bg-[#F5F7F5] px-5 pb-20 pt-28 sm:px-8 md:pb-28 md:pt-36">

        <div className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full bg-[#003B36]/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-[#D7263D]/[0.06] blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          {/* BREADCRUMB */}

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-10 flex items-center gap-2 text-xs font-medium text-[#696F70] sm:text-sm"
          >
            <Link
              to="/"
              className="transition hover:text-[#003B36]"
            >
              Home
            </Link>

            <span className="text-[#A0A5A2]">/</span>

            <span className="font-semibold text-[#171A1A]">
              Contact
            </span>
          </motion.div>

          <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-12">

            {/* HERO CONTENT */}

            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="max-w-2xl"
            >

              <motion.div variants={fadeUp}>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E7EBE8] bg-white px-4 py-2 text-xs font-bold text-[#003B36] shadow-sm sm:text-sm">
                  <Sparkles
                    size={15}
                    className="text-[#D7263D]"
                  />
                  Get in Touch
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="mt-7 text-4xl font-bold leading-[1.12] tracking-tight text-[#171A1A] sm:text-5xl lg:text-6xl"
              >
                Let's Talk About

                <span className="mt-2 block text-[#003B36]">
                  Your Next Big Idea.
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 max-w-xl text-sm leading-8 text-[#696F70] sm:text-base"
              >
                Have a website idea or a business that needs a stronger online
                presence? Let's discuss your goals and build a digital solution
                that works for your business.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-9 flex flex-col gap-3 sm:flex-row"
              >
                <a
                  href="#contact-form"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#003B36] px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#07564E] hover:shadow-lg hover:shadow-[#003B36]/15"
                >
                  Let's Talk
                  <ArrowUpRight size={17} />
                </a>

                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-[#E7EBE8] bg-white px-7 py-4 text-sm font-semibold text-[#171A1A] transition hover:-translate-y-1 hover:border-[#003B36]/40 hover:text-[#003B36]"
                >
                  Explore Services
                  <ArrowRight size={17} />
                </Link>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-medium text-[#696F70]"
              >
                <span className="flex items-center gap-2">
                  <CheckCircle2
                    size={15}
                    className="text-[#003B36]"
                  />
                  Professional Solutions
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2
                    size={15}
                    className="text-[#003B36]"
                  />
                  Responsive Websites
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2
                    size={15}
                    className="text-[#003B36]"
                  />
                  Worldwide Projects
                </span>
              </motion.div>
            </motion.div>

            {/* HERO IMAGE COMPOSITION */}

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeRight}
              className="relative mx-auto w-full max-w-xl pb-12 pr-3 sm:pb-14 sm:pr-5 lg:mx-0 lg:max-w-none"
            >

              <motion.div
                animate={{
                  rotate: [0, 5, 0],
                  scale: [1, 1.04, 1],
                }}
                transition={{
                  duration: 9,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute -right-3 -top-5 h-28 w-28 rounded-full border border-[#003B36]/30"
              />

              <div className="pointer-events-none absolute -bottom-2 -left-5 h-32 w-32 rounded-full bg-[#D7263D]/[0.07] blur-2xl" />

              {/* MAIN IMAGE */}

              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.35 }}
                className="relative z-10 overflow-hidden rounded-[2rem] border-[7px] border-white bg-white shadow-[0_25px_70px_rgba(23,26,26,0.13)]"
              >
                <img
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"
                  alt="Bright modern creative workspace"
                  className="h-[340px] w-full object-cover sm:h-[430px] lg:h-[470px]"
                  fetchPriority="high"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#171A1A]/65 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-7">
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/75">
                    Creative Digital Solutions
                  </span>

                  <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                    Your Vision. Our Expertise.
                  </h2>

                  <p className="mt-2 max-w-xs text-xs leading-6 text-white/80 sm:text-sm">
                    Let's create something meaningful for your business.
                  </p>
                </div>
              </motion.div>

              {/* FLOATING LAPTOP IMAGE */}

              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-1 -left-1 z-20 w-[48%] overflow-hidden rounded-2xl border-[5px] border-white bg-white shadow-[0_18px_45px_rgba(23,26,26,0.16)] sm:-left-5 sm:bottom-0"
              >
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&q=85"
                  alt="Laptop showing a web development workspace"
                  className="h-28 w-full object-cover sm:h-36"
                  loading="lazy"
                />

                <div className="flex items-center gap-2 px-3 py-3 sm:px-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#003B36]/10 text-[#003B36]">
                    <Globe size={15} />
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

              {/* FLOATING AVAILABILITY CARD */}

              <motion.div
                animate={{ y: [0, 9, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute -right-1 bottom-10 z-20 rounded-2xl border border-[#E7EBE8] bg-white p-3 shadow-lg sm:-right-2 sm:bottom-16 sm:p-4"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#003B36]/10 text-[#003B36]">
                    <CheckCircle2 size={18} />
                  </span>

                  <div>
                    <p className="text-[10px] font-bold text-[#171A1A] sm:text-xs">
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

      <section className="bg-white px-5 py-20 sm:px-8 md:py-24">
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
            className="mt-12 grid gap-5 md:grid-cols-3"
          >
            {contactItems.map((item) => {
              const Icon = item.icon;

              return (
                <motion.a
                  variants={fadeUp}
                  key={item.title}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  whileHover={{ y: -7 }}
                  className="group rounded-3xl border border-[#E7EBE8] bg-white p-6 transition duration-300 hover:border-[#07564E]/40 hover:shadow-[0_18px_45px_rgba(23,26,26,0.07)] sm:p-8"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#003B36]/10 text-[#003B36] transition duration-300 group-hover:bg-[#003B36] group-hover:text-white">
                    <Icon size={21} strokeWidth={1.7} />
                  </div>

                  <h3 className="mt-7 text-sm font-bold text-[#171A1A]">
                    {item.title}
                  </h3>

                  <p className="mt-2 break-words text-base font-bold text-[#171A1A]">
                    {item.value}
                  </p>

                  <p className="mt-2 text-xs leading-6 text-[#696F70]">
                    {item.detail}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-xs font-bold text-[#003B36]">
                    Get in Touch

                    <ArrowUpRight
                      size={15}
                      className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </motion.a>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* =====================================
          CONTACT FORM
      ===================================== */}

      <section
        id="contact-form"
        className="scroll-mt-24 bg-[#F5F7F5] px-5 py-20 sm:px-8 md:py-24"
      >
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mb-12"
          >
            <SectionHeading
              eyebrow="Let's Connect"
              title="Let's Discuss Your Project."
              description="Tell me what you have in mind. Share your requirements and let's work towards the right solution for your business."
            />
          </motion.div>

          <div className="grid items-stretch gap-7 lg:grid-cols-[0.85fr_1.15fr]">

            {/* LEFT INFORMATION PANEL */}

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              variants={fadeLeft}
              className="flex h-full flex-col rounded-3xl border border-[#E7EBE8] bg-white p-7 shadow-[0_15px_45px_rgba(23,26,26,0.04)] sm:p-9 lg:p-10"
            >
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E7EBE8] bg-[#F5F7F5] px-4 py-2 text-xs font-semibold text-[#003B36]">
                  <Sparkles size={14} />
                  Let's Work Together
                </span>

                <h3 className="mt-7 text-2xl font-bold leading-snug text-[#171A1A] sm:text-3xl">
                  Have a project in mind?

                  <span className="mt-1 block text-[#003B36]">
                    Let's make it happen.
                  </span>
                </h3>

                <p className="mt-5 text-sm leading-7 text-[#696F70]">
                  Whether you need a business website, e-commerce store,
                  portfolio, or a custom web application, I'm ready to help
                  bring your idea to life.
                </p>
              </div>

              <div className="mt-9 space-y-6">

                <a
                  href="tel:+916386612776"
                  className="group flex items-center gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#003B36]/10 text-[#003B36] transition group-hover:bg-[#003B36] group-hover:text-white">
                    <MessageCircle size={19} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-[#8A918D]">
                      Direct Contact
                    </p>

                    <p className="mt-1 text-sm font-semibold text-[#171A1A]">
                      +91 6386612776
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:sachindeveloper63@gmail.com"
                  className="group flex items-center gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#003B36]/10 text-[#003B36] transition group-hover:bg-[#003B36] group-hover:text-white">
                    <Mail size={19} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-[#8A918D]">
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
                    <p className="text-xs text-[#8A918D]">
                      Project Enquiries
                    </p>

                    <p className="mt-1 text-sm font-semibold text-[#171A1A]">
                      Available for new projects
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-10">
                <div className="rounded-2xl border border-[#E7EBE8] bg-[#F5F7F5] p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#003B36]">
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
              className="flex h-full flex-col rounded-3xl border border-[#E7EBE8] bg-white p-5 shadow-[0_15px_45px_rgba(23,26,26,0.04)] sm:p-7 lg:p-8"
            >
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#003B36]">
                  Project Enquiry
                </span>

                <h3 className="mt-2 text-2xl font-bold text-[#171A1A]">
                  Send Me a Message
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#696F70]">
                  Fill out the form below and share your project requirements.
                </p>
              </div>

              <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-bold text-[#171A1A] sm:text-sm"
                  >
                    Your Name *
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-bold text-[#171A1A] sm:text-sm"
                  >
                    Email Address *
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-2 block text-xs font-bold text-[#171A1A] sm:text-sm"
                  >
                    Phone Number *
                  </label>

                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-xs font-bold text-[#171A1A] sm:text-sm"
                  >
                    Project Subject *
                  </label>

                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="What is your project about?"
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs font-bold text-[#171A1A] sm:text-sm"
                  >
                    Tell Us About Your Project *
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your project, requirements, and goals..."
                    className={`${inputClass} min-h-[110px] resize-y`}
                  />
                </div>
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  disabled={submitState.loading}
                  className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#003B36] px-7 py-3.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#07564E] hover:shadow-lg hover:shadow-[#003B36]/15 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {submitState.loading ? "Sending…" : "Send Message"}
                  <Send size={16} />
                </button>

                <p
                  className={`mt-3 text-sm ${
                    submitState.error
                      ? "text-[#D7263D]"
                      : "text-[#07564E]"
                  }`}
                  role="status"
                >
                  {submitState.message ||
                    "Your enquiry will be securely saved and sent to the website administrator."}
                </p>
              </div>
            </motion.form>
          </div>
        </div>
      </section>

      {/* =====================================
          SERVICES CTA
      ===================================== */}

      <section className="bg-white px-5 py-20 sm:px-8 md:py-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#E7EBE8] bg-[#F5F7F5] px-6 py-14 sm:px-12 sm:py-16"
        >
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#003B36]/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#D7263D]/[0.06] blur-3xl" />

          <div className="relative mx-auto max-w-3xl text-center">

            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#003B36] shadow-sm">
              <Globe size={22} />
            </div>

            <span className="mt-6 block text-xs font-bold uppercase tracking-[0.2em] text-[#003B36]">
              Let's Work Together
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#171A1A] sm:text-4xl">
              Start Your Website Project.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#696F70] sm:text-base">
              Tell us about your project and let's create a professional
              online presence that helps your business move forward.
            </p>

            <Link
              to="/services"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#003B36] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#07564E]"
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
            <a
              href="#contact-form"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#003B36] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#07564E]"
            >
              Get Started
              <ArrowUpRight size={17} />
            </a>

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
    </div>
  );
}
