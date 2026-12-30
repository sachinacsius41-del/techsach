
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Smartphone,
  MonitorSmartphone,
  Rocket,
  Search,
  MessageCircle,
  Phone,
  Send,
  BriefcaseBusiness,
  Users,
  Award,
  Laptop,
  Palette,
  Layers3,
  Globe2,
  ShieldCheck,
  Lightbulb,
  Target,
  Sparkles,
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

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -45 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 45 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const reveal = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, amount: 0.15 },
};

const skills = [
  { name: "WordPress", level: "Expertise", icon: Globe2 },
  { name: "Elementor", level: "Expertise", icon: Layers3 },
  { name: "WooCommerce", level: "Development", icon: BriefcaseBusiness },
  { name: "React JS", level: "Development", icon: Code2 },
  { name: "JavaScript", level: "Development", icon: Code2 },
  { name: "HTML & CSS", level: "Development", icon: Laptop },
  { name: "Tailwind CSS", level: "Styling", icon: Palette },
  { name: "Node.js", level: "Backend", icon: MonitorSmartphone },
  { name: "MongoDB", level: "Database", icon: Layers3 },
  { name: "Figma to Website", level: "Design to Code", icon: Sparkles },
];

const stats = [
  { value: "20+", label: "Projects Worked On", icon: BriefcaseBusiness },
  { value: "6+", label: "Happy Clients", icon: Users },
  { value: "1+", label: "Years Experience", icon: Award },
  { value: "5+", label: "Web Solutions Delivered", icon: Laptop },
];

const process = [
  {
    number: "01",
    title: "Planning & Strategy",
    description:
      "Understanding your business, goals, target audience, and project requirements before starting development.",
    icon: Search,
  },
  {
    number: "02",
    title: "Design & Development",
    description:
      "Creating a modern, responsive, and user-friendly website with attention to every detail.",
    icon: Code2,
  },
  {
    number: "03",
    title: "Testing & Launch",
    description:
      "Testing performance, responsiveness, and functionality before making your website live.",
    icon: Rocket,
  },
];

function SectionHeading({ eyebrow, title, description, centered = true }) {
  return (
    <motion.div
      variants={fadeUp}
      {...reveal}
      className={`mb-12 max-w-3xl ${
        centered ? "mx-auto text-center" : "text-left"
      }`}
    >
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#6425E8]">
        {eyebrow}
      </p>

      <h2 className="text-[25px] font-semibold leading-tight tracking-tight text-[#171A1A] md:text-[36px]">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-sm leading-7 text-[#696F70] md:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}

function About() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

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
      `Website Project Inquiry - ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\n` +
        `Phone: ${form.phone}\n` +
        `Email: ${form.email}\n` +
        `Service: ${form.service}\n\n` +
        `Project Details:\n${form.message}`
    );

    window.location.href = `mailto:sachindeveloper63@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="overflow-hidden bg-white text-[#171A1A]">
      {/* HERO */}
      <section className="relative bg-[#F5F7F5] px-5 pb-16 pt-16 md:px-10 md:pb-24 md:pt-24">
        <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-[#6425E8]/[0.08] blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-[#D7263D]/[0.07] blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="mx-auto max-w-3xl text-center"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#003B36]/15 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#003B36] shadow-sm">
                <Sparkles size={14} className="text-[#6425E8]" />
                Get to know me
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-7 text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl"
            >
              Building Digital
              <span className="block text-[#003B36]">
                Experiences That Matter.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#696F70] md:text-base"
            >
              I'm Sachin Sharma, a web developer passionate about creating
              modern, responsive, and meaningful digital experiences that help
              businesses grow online.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap justify-center gap-4"
            >
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#003B36] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#07564E] hover:shadow-xl hover:shadow-[#003B36]/20"
              >
                Let's Work Together
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                to="/portfolio"
                className="inline-flex items-center gap-3 rounded-full border border-[#003B36]/20 bg-white px-7 py-3.5 text-sm font-semibold text-[#003B36] transition-all duration-300 hover:-translate-y-1 hover:border-[#003B36] hover:shadow-lg"
              >
                View My Work
                <ArrowRight size={17} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT INTRO */}
      <section className="px-5 py-12 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div variants={fadeLeft} {...reveal} className="relative">
            <div className="absolute -left-4 -top-4 h-32 w-32 rounded-3xl bg-[#003B36]/10" />
            <div className="absolute -bottom-5 -right-5 h-36 w-36 rounded-3xl bg-[#D7263D]/10" />

            <div className="relative overflow-hidden rounded-[28px] border border-[#E7EBE8] bg-[#F5F7F5] shadow-xl shadow-[#003B36]/10">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1100&q=85"
                alt="Modern web development workspace"
                className="h-[380px] w-full object-cover sm:h-[480px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#00231F]/70 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/30 bg-white/95 p-5 shadow-lg backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6425E8]">
                  Your Web Development Partner
                </p>
                <h3 className="mt-2 text-xl font-semibold text-[#171A1A]">
                  Sachin Sharma
                </h3>
                <p className="mt-1 text-sm text-[#696F70]">
                  WordPress & React Developer
                </p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute -right-3 top-8 flex items-center gap-3 rounded-2xl border border-[#E7EBE8] bg-white px-4 py-3 shadow-xl sm:-right-7"
            >
              <div className="rounded-xl bg-[#6425E8]/10 p-2.5 text-[#6425E8]">
                <Code2 size={21} />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#171A1A]">Clean Code</p>
                <p className="text-xs text-[#696F70]">Modern Development</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div variants={fadeRight} {...reveal}>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#6425E8]">
              About Me
            </p>

            <h2 className="text-[27px] font-semibold leading-tight tracking-tight text-[#171A1A] md:text-[39px]">
              Web Developer Building Modern Websites & Digital Experiences
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#696F70] md:text-base">
              Hello! I'm Sachin Sharma, a passionate web developer focused on
              building websites that combine attractive design with reliable
              functionality. I enjoy turning ideas into digital experiences
              that are simple to use, visually engaging, and built around real
              business goals.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#696F70] md:text-base">
              My work includes WordPress, Elementor, WooCommerce, React, and
              modern web technologies. From a business website to an e-commerce
              platform, I focus on delivering responsive, fast, and scalable
              solutions.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Smartphone,
                  title: "Responsive Design",
                  text: "Designed for every screen.",
                },
                {
                  icon: ShieldCheck,
                  title: "Reliable Development",
                  text: "Built with care and precision.",
                },
                {
                  icon: Palette,
                  title: "Creative Approach",
                  text: "Clean and engaging visuals.",
                },
                {
                  icon: MessageCircle,
                  title: "Clear Communication",
                  text: "Your goals stay in focus.",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3 rounded-2xl border border-[#E7EBE8] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#003B36]/30 hover:shadow-lg hover:shadow-[#003B36]/[0.06]"
                  >
                    <div className="rounded-xl bg-[#003B36]/10 p-2.5 text-[#003B36]">
                      <Icon size={19} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#171A1A]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-[#696F70]">
                        {item.text}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <Link
              to="/portfolio"
              className="group mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#003B36] transition-colors hover:text-[#6425E8]"
            >
              Explore My Projects
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="bg-[#F5F7F5] px-5 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={stagger}
            {...reveal}
            className="grid grid-cols-2 gap-4 lg:grid-cols-4"
          >
            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.label}
                  variants={fadeUp}
                  className="group rounded-3xl border border-[#E7EBE8] bg-white p-5 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#003B36]/30 hover:shadow-xl hover:shadow-[#003B36]/[0.07] sm:p-7"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#003B36]/10 text-[#003B36] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#6425E8]/10 group-hover:text-[#6425E8]">
                    <Icon size={22} />
                  </div>

                  <h3 className="text-3xl font-semibold tracking-tight text-[#003B36] md:text-4xl">
                    {item.value}
                  </h3>

                  <p className="mt-2 text-xs font-medium text-[#696F70] sm:text-sm">
                    {item.label}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="px-5 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What Drives Me"
            title="Turning Ideas Into Meaningful Digital Solutions"
            description="My approach is built around understanding people, solving problems, and creating websites that make a difference."
          />

          <motion.div
            variants={stagger}
            {...reveal}
            className="grid gap-6 md:grid-cols-2"
          >
            <motion.div
              variants={fadeUp}
              className="group relative overflow-hidden rounded-[28px] bg-[#003B36] p-7 text-white md:p-10"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#6425E8]/25 blur-2xl transition-transform duration-500 group-hover:scale-150" />

              <div className="relative">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#B7A1FF]">
                  <Target size={27} />
                </div>

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7A1FF]">
                  My Mission
                </p>

               <h3 className="mt-3 text-2xl font-semibold text-white">
  Build With Purpose
</h3>

                <p className="mt-4 text-sm leading-7 text-white/70">
                  My mission is to help businesses establish a strong online
                  presence through modern, user-friendly, and performance-focused
                  websites that support their growth.
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="group relative overflow-hidden rounded-[28px] border border-[#E7EBE8] bg-[#F5F7F5] p-7 md:p-10"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#D7263D]/10 blur-2xl transition-transform duration-500 group-hover:scale-150" />

              <div className="relative">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#6425E8]/10 text-[#6425E8]">
                  <Lightbulb size={27} />
                </div>

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6425E8]">
                  My Vision
                </p>

                <h3 className="mt-3 text-2xl font-semibold text-[#171A1A]">
                  Create Better Experiences
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#696F70]">
                  My vision is to keep learning and using modern technologies
                  to create digital experiences that are useful, accessible,
                  and ready for the future.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* WHO I AM */}
      <section className="bg-[#F5F7F5] px-5 py-14 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <motion.div variants={fadeLeft} {...reveal}>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#6425E8]">
              Who I Am
            </p>

            <h2 className="text-[27px] font-semibold leading-tight text-[#171A1A] md:text-[38px]">
              More Than Just Writing Code
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#696F70] md:text-base">
              I believe a successful website is more than its appearance. It
              should communicate clearly, work smoothly, and make it easier
              for visitors to take action.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#696F70] md:text-base">
              I bring together design thinking, development skills, and
              attention to detail to create websites that represent a brand
              and support its objectives.
            </p>

            <div className="mt-7 space-y-4">
              {[
                "Understanding your business and project goals.",
                "Creating user-friendly and responsive experiences.",
                "Focusing on performance and clean development.",
                "Providing clear communication throughout the project.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#003B36]/10 text-[#003B36]">
                    <Check size={14} />
                  </span>
                  <p className="text-sm leading-6 text-[#696F70]">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeRight} {...reveal} className="relative">
            <div className="absolute -right-3 -top-3 h-28 w-28 rounded-3xl bg-[#6425E8]/10" />

            <div className="relative overflow-hidden rounded-[28px] bg-[#E9EFEC]">
              <img
                src="https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=1100&q=85"
                alt="Creative website design and development"
                className="h-[340px] w-full object-cover sm:h-[430px]"
              />
            </div>

            <div className="absolute -bottom-5 -left-3 max-w-[230px] rounded-2xl border border-[#E7EBE8] bg-white p-5 shadow-xl sm:-left-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#003B36]/10 p-3 text-[#003B36]">
                  <MonitorSmartphone size={22} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#171A1A]">
                    Digital Solutions
                  </p>
                  <p className="mt-1 text-xs text-[#696F70]">
                    Designed to perform
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="My Expertise"
            title="Technologies & Skills"
            description="The tools and technologies I use to bring creative ideas to life and build practical web solutions."
          />

          <motion.div
            variants={stagger}
            {...reveal}
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
          >
            {skills.map((skill) => {
              const Icon = skill.icon;

              return (
                <motion.div
                  key={skill.name}
                  variants={fadeUp}
                  className="group rounded-2xl border border-[#E7EBE8] bg-white p-5 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#003B36]/30 hover:shadow-xl hover:shadow-[#003B36]/[0.07]"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#003B36]/10 text-[#003B36] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#6425E8]/10 group-hover:text-[#6425E8]">
                    <Icon size={22} />
                  </div>

                  <h3 className="text-sm font-semibold text-[#171A1A]">
                    {skill.name}
                  </h3>

                  <p className="mt-2 text-[11px] font-medium uppercase tracking-wider text-[#6425E8]">
                    {skill.level}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* WORK PROCESS */}
      <section className="bg-[#F5F7F5] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="How I Work"
            title="A Simple Process. Better Results."
            description="Every project follows a clear process to keep the work organized and focused on your goals."
          />

          <motion.div
            variants={stagger}
            {...reveal}
            className="grid gap-6 md:grid-cols-3"
          >
            {process.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  variants={fadeUp}
                  className="group relative overflow-hidden rounded-[26px] border border-[#E7EBE8] bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#003B36]/30 hover:shadow-xl hover:shadow-[#003B36]/[0.07]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-4xl font-semibold text-[#003B36]/20">
                      {item.number}
                    </span>

                    <div className="rounded-2xl bg-[#003B36]/10 p-3 text-[#003B36] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#6425E8]/10 group-hover:text-[#6425E8]">
                      <Icon size={24} />
                    </div>
                  </div>

                  <h3 className="mt-7 text-lg font-semibold text-[#171A1A]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#696F70]">
                    {item.description}
                  </p>

                  <div className="mt-6 h-1 w-12 rounded-full bg-[#D7263D] transition-all duration-300 group-hover:w-20" />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIAL PLACEHOLDER */}
      <section className="px-5 py-14 md:px-10 md:py-20">
        <motion.div
          variants={fadeUp}
          {...reveal}
          className="mx-auto max-w-5xl rounded-[30px] border border-[#E7EBE8] bg-[#F5F7F5] px-6 py-12 text-center md:px-14 md:py-16"
        >
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#6425E8]/10 text-[#6425E8]">
            <MessageCircle size={26} />
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#6425E8]">
            Client Feedback
          </p>

          <h2 className="mt-4 text-2xl font-semibold text-[#171A1A] md:text-3xl">
            Every Project Is a New Partnership
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#696F70]">
            I value every opportunity to work with businesses and individuals
            to bring their ideas online. My focus is on clear communication,
            thoughtful development, and delivering work that meets project
            requirements.
          </p>

          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#003B36] transition-colors hover:text-[#6425E8]"
          >
            Start a Conversation
            <ArrowUpRight size={17} />
          </Link>
        </motion.div>
      </section>

      {/* CONTACT FORM */}
      <section className="bg-[#F5F7F5] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <motion.div variants={fadeLeft} {...reveal}>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#6425E8]">
              Let's Connect
            </p>

            <h2 className="text-[28px] font-semibold leading-tight text-[#171A1A] md:text-[40px]">
              Have a Project in Mind?
              <span className="block text-[#003B36]">
                Let's Talk About It.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#696F70] md:text-base">
              Whether you need a new website, an e-commerce platform, or want
              to improve your existing website, I'd love to hear about your
              project.
            </p>

            <div className="mt-9 space-y-5">
              <a
                href="tel:+916386612776"
                className="group flex items-center gap-4 rounded-2xl border border-[#E7EBE8] bg-white p-4 transition-all hover:border-[#003B36]/30 hover:shadow-lg"
              >
                <div className="rounded-xl bg-[#003B36]/10 p-3 text-[#003B36]">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-[#696F70]">Call Me</p>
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
                href="tel:+916306413314"
                className="group flex items-center gap-4 rounded-2xl border border-[#E7EBE8] bg-white p-4 transition-all hover:border-[#003B36]/30 hover:shadow-lg"
              >
                <div className="rounded-xl bg-[#D7263D]/10 p-3 text-[#D7263D]">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-[#696F70]">Alternate Number</p>
                  <p className="mt-1 text-sm font-semibold text-[#171A1A]">
                    +91 6306413314
                  </p>
                </div>
                <ArrowUpRight
                  size={18}
                  className="ml-auto text-[#003B36] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              <a
                href="mailto:sachindeveloper63@gmail.com"
                className="group flex items-center gap-4 rounded-2xl border border-[#E7EBE8] bg-white p-4 transition-all hover:border-[#003B36]/30 hover:shadow-lg"
              >
                <div className="rounded-xl bg-[#6425E8]/10 p-3 text-[#6425E8]">
                  <Send size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#696F70]">Email Me</p>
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
          </motion.div>

          <motion.div variants={fadeRight} {...reveal}>
            <form
              onSubmit={handleSubmit}
              className="rounded-[28px] border border-[#E7EBE8] bg-white p-6 shadow-xl shadow-[#003B36]/[0.06] sm:p-9"
            >
              <h3 className="text-xl font-semibold text-[#171A1A]">
                Start Your Website Project
              </h3>

              <p className="mt-2 text-sm text-[#696F70]">
                Share a few details and let's discuss your requirements.
              </p>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#171A1A]">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    autoComplete="name"
                    required
                    className="w-full rounded-xl border border-[#E7EBE8] bg-[#F5F7F5] px-4 py-3 text-sm text-[#171A1A] outline-none transition-all placeholder:text-[#969D99] focus:border-[#003B36] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#171A1A]">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    autoComplete="tel"
                    required
                    className="w-full rounded-xl border border-[#E7EBE8] bg-[#F5F7F5] px-4 py-3 text-sm text-[#171A1A] outline-none transition-all placeholder:text-[#969D99] focus:border-[#003B36] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#171A1A]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    autoComplete="email"
                    required
                    className="w-full rounded-xl border border-[#E7EBE8] bg-[#F5F7F5] px-4 py-3 text-sm text-[#171A1A] outline-none transition-all placeholder:text-[#969D99] focus:border-[#003B36] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#171A1A]">
                    Select a Service *
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-[#E7EBE8] bg-[#F5F7F5] px-4 py-3 text-sm text-[#171A1A] outline-none transition-all focus:border-[#003B36] focus:bg-white"
                  >
                    <option value="">Choose a service</option>
                    <option value="Custom Website Development">
                      Custom Website Development
                    </option>
                    <option value="WordPress Development">
                      WordPress Development
                    </option>
                    <option value="React Development">
                      React Development
                    </option>
                    <option value="E-commerce Development">
                      E-commerce Development
                    </option>
                    <option value="Website Redesign">Website Redesign</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-xs font-semibold text-[#171A1A]">
                    Tell Me About Your Project *
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your project and requirements..."
                    rows={5}
                    required
                    className="w-full resize-none rounded-xl border border-[#E7EBE8] bg-[#F5F7F5] px-4 py-3 text-sm text-[#171A1A] outline-none transition-all placeholder:text-[#969D99] focus:border-[#003B36] focus:bg-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="group mt-6 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#003B36] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#07564E] hover:shadow-lg hover:shadow-[#003B36]/20"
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
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-white px-5 pb-16 pt-8 md:px-10 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-[#003B36] px-6 py-14 text-center shadow-[0_25px_70px_rgba(0,59,54,0.2)] sm:px-12 md:py-20"
        >
          <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-[#6425E8]/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-[#D7263D]/20 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B7A1FF]">
              <Sparkles size={14} />
              Let's Create Something
            </span>

            <h2 className="mt-6 text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
              Let's build something great together.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/65 md:text-base">
              Have an idea for your next website? Let's turn it into a modern
              digital experience that helps your business move forward.
            </p>

            <Link
              to="/contact"
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#003B36] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D7263D] hover:text-white hover:shadow-xl"
            >
              Start Your Project
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

export default About;
