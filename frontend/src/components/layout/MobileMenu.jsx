
import { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, X } from "lucide-react";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export default function MobileMenu({
  open,
  onClose,
  socialLinks = [],
}) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  const handleClose = () => {
    onClose?.();
  };

  return (
    <>
      {/* BACKDROP */}
      <div
        onClick={handleClose}
        aria-hidden="true"
        className={`fixed inset-0 z-[99] bg-[#071D1F]/55 backdrop-blur-sm transition-all duration-500 md:hidden ${
          open
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      />

      {/* PREMIUM SIDE MENU */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        className={`fixed right-0 top-0 z-[100] flex h-[100dvh] w-1/2 max-w-[420px] flex-col overflow-hidden border-l border-[#456365]/50 bg-gradient-to-br from-[#0B3032] via-[#082729] to-[#061D1F] shadow-[-25px_0_70px_rgba(0,0,0,0.28)] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          open
            ? "translate-x-0 scale-100 opacity-100"
            : "pointer-events-none translate-x-full scale-[0.97] opacity-80"
        }`}
      >
        {/* DECORATIVE BACKGROUND */}
        <div className="pointer-events-none absolute -right-20 top-24 h-48 w-48 rounded-full border border-white/[0.06]" />
        <div className="pointer-events-none absolute -right-12 top-32 h-32 w-32 rounded-full border border-white/[0.05]" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-[#D71932]/[0.07] blur-3xl" />

        {/* HEADER */}
        <div className="relative z-10 flex h-[76px] shrink-0 items-center justify-between border-b border-white/10 px-3 sm:px-5">
          <Link
            to="/"
            onClick={handleClose}
            tabIndex={open ? 0 : -1}
            className="flex min-w-0 items-center gap-2"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 font-mono text-base font-bold text-white shadow-inner">
              F
            </span>

            <span className="truncate text-xs font-semibold tracking-tight text-white sm:text-sm">
              Freelancer{" "}
              <span className="text-[#FF7885]">Sachin</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close navigation"
            tabIndex={open ? 0 : -1}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.07] text-white transition-all duration-300 hover:rotate-90 hover:border-[#FF7885]/60 hover:bg-[#D71932] hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* SCROLLABLE CONTENT */}
        <div className="relative z-10 min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-7 pt-6 sm:px-5">
          {/* SECTION LABEL */}
          <div className="mb-4 flex items-center justify-between gap-2">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#FF8994] sm:text-[10px]">
              Explore
            </p>

            <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />

            <span className="font-mono text-[9px] text-white/40">
              MENU / 06
            </span>
          </div>

          {/* NAVIGATION */}
          <nav aria-label="Mobile navigation" className="space-y-2">
            {links.map((item, index) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={handleClose}
                tabIndex={open ? 0 : -1}
                style={{
                  transitionDelay: open
                    ? `${150 + index * 65}ms`
                    : "0ms",
                }}
                className={({ isActive }) =>
                  `group relative flex min-w-0 items-center justify-between gap-1 overflow-hidden rounded-xl border px-2 py-3 transition-all duration-500 sm:px-3 sm:py-3.5 ${
                    open
                      ? "translate-x-0 opacity-100"
                      : "translate-x-8 opacity-0"
                  } ${
                    isActive
                      ? "border-[#E76A77]/50 bg-gradient-to-r from-[#D71932]/25 to-[#D71932]/10 text-white shadow-[0_6px_20px_rgba(215,25,50,0.12)]"
                      : "border-white/[0.07] bg-white/[0.035] text-white/70 hover:border-white/20 hover:bg-white/[0.09] hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className={`shrink-0 font-mono text-[9px] transition-colors duration-300 sm:text-[10px] ${
                          isActive
                            ? "text-[#FF8994]"
                            : "text-white/30 group-hover:text-[#FF8994]"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="truncate text-[clamp(12px,2.8vw,17px)] font-semibold tracking-tight">
                        {item.label}
                      </span>
                    </span>

                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${
                        isActive
                          ? "bg-[#D71932] text-white"
                          : "bg-white/[0.06] text-white/40 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-white/10 group-hover:text-[#FF8994]"
                      }`}
                    >
                      <ArrowUpRight size={15} />
                    </span>

                    {isActive && (
                      <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[#FF7885]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* SOCIAL MEDIA */}
          <div
            className={`mt-6 rounded-2xl border border-white/10 bg-white/[0.055] p-3 shadow-[0_12px_35px_rgba(0,0,0,0.12)] backdrop-blur-md transition-all duration-700 ${
              open
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
            style={{ transitionDelay: open ? "550ms" : "0ms" }}
          >
            <div className="mb-3">
              <p className="text-xs font-bold text-white">
                Let's Connect
              </p>
              <p className="mt-1 text-[9px] leading-relaxed text-white/45 sm:text-[10px]">
                Find me across social platforms.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.label}
                    aria-label={social.label}
                    tabIndex={open ? 0 : -1}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:shadow-lg sm:h-10 sm:w-10"
                    style={{
                      color: social.color,
                      backgroundColor: social.background,
                    }}
                  >
                    {Icon && <Icon size={17} />}
                  </a>
                );
              })}

              {socialLinks.length === 0 && (
                <p className="text-[10px] text-white/45">
                  Social links are currently unavailable.
                </p>
              )}
            </div>
          </div>

          {/* FOOTER */}
          <div className="mt-7">
            <div className="mb-4 h-px bg-gradient-to-r from-white/20 to-transparent" />

            <p className="text-[8px] font-semibold leading-relaxed tracking-[0.13em] text-white/45 sm:text-[9px]">
              DIGITAL EXPERIENCES.
              <br />
              BUILT WITH PURPOSE.
            </p>

            <p className="mt-2 text-[9px] text-[#FF8994] sm:text-[10px]">
              Freelancer Sachin · New Delhi, India
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
