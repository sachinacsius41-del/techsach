
import { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, X } from "lucide-react";
import logo from "../../assets/light-logo.png";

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

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const handleClose = () => onClose?.();

  return (
    <>
      <style>{`
        @keyframes bottomReceiptOpen {
          0% {
            opacity: 0;
            transform: translateY(45px);
            clip-path: inset(100% 0 0 0);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
            clip-path: inset(0 0 0 0);
          }
        }

        @keyframes bottomReceiptItem {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .bottom-receipt {
          opacity: 0;
          transform: translateY(45px);
          clip-path: inset(100% 0 0 0);
        }

        .bottom-receipt.receipt-open {
          animation: bottomReceiptOpen 750ms cubic-bezier(.16,1,.3,1) forwards;
        }

        .bottom-receipt-item {
          opacity: 0;
          transform: translateY(12px);
        }

        .receipt-open .bottom-receipt-item {
          animation: bottomReceiptItem 450ms cubic-bezier(.22,1,.36,1) forwards;
        }

        .bottom-receipt-tear {
          background-color: #0A292B;
          background-image: radial-gradient(
            circle at 7px 0,
            transparent 6px,
            #0A292B 6.5px
          );
          background-size: 14px 14px;
          background-position: 0 0;
          background-repeat: repeat-x;
        }

        .bottom-receipt-scroll {
          scrollbar-width: thin;
          scrollbar-color: rgba(255,255,255,.18) transparent;
        }

        @media (prefers-reduced-motion: reduce) {
          .bottom-receipt,
          .bottom-receipt.receipt-open,
          .receipt-open .bottom-receipt-item {
            animation: none !important;
            opacity: 1;
            transform: none;
            clip-path: none;
          }
        }
      `}</style>

      {/* BACKDROP */}
      <div
        onClick={handleClose}
        aria-hidden="true"
        className={`fixed inset-0 z-[99] bg-[#071D1F]/65 backdrop-blur-sm transition-all duration-500 md:hidden ${
          open
            ? "visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      />

      {/* BOTTOM RECEIPT MENU */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        className={`fixed bottom-2 left-2 right-2 z-[100] mx-auto flex max-h-[88dvh] w-auto max-w-[480px] flex-col overflow-hidden rounded-2xl border border-[#456365]/60 bg-[#082729] shadow-[0_-15px_70px_rgba(0,0,0,0.4)] transition-[opacity,transform] duration-300 md:hidden ${
          open
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-8 scale-[0.98] opacity-0"
        }`}
      >
        {/* FULL LOGO HEADER */}
        <div className="relative shrink-0 border-b border-white/10 bg-gradient-to-b from-[#123A3C] to-[#092729] px-4 py-2.5">
          <div className="flex items-center justify-center">
            <Link
              to="/"
              onClick={handleClose}
              tabIndex={open ? 0 : -1}
              aria-label="TECHSACH home"
              className="flex h-[75px] flex-1 items-center justify-center"
            >
              <img
                src={logo}
                alt="TECHSACH"
                className="h-[72px] w-auto max-w-[240px] object-contain"
              />
            </Link>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close navigation"
              tabIndex={open ? 0 : -1}
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl border border-white/15 bg-white/[0.07] text-white transition-all duration-300 hover:rotate-90 hover:border-[#FF7885]/60 hover:bg-[#D71932]"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* RECEIPT CONTENT */}
        <div
          className={`bottom-receipt flex min-h-0 flex-col overflow-hidden bg-gradient-to-br from-[#103436] via-[#0A292B] to-[#082426] ${
            open ? "receipt-open" : ""
          }`}
        >
          <div className="bottom-receipt-scroll min-h-0 overflow-y-auto overscroll-contain px-4 pb-4 pt-3">

            {/* BRAND TAGLINE */}
            <div
              className="bottom-receipt-item mb-3 flex flex-col items-center"
              style={{ animationDelay: "100ms" }}
            >
              <p className="text-center text-[8px] font-semibold uppercase tracking-[0.2em] text-[#FF8994]">
                Digital experiences. Built with purpose.
              </p>
            </div>

            {/* RECEIPT DIVIDER */}
            <div
              className="bottom-receipt-item mb-3 flex items-center gap-3"
              style={{ animationDelay: "180ms" }}
            >
              <span className="h-px flex-1 border-t border-dashed border-white/20" />

              <span className="font-mono text-[9px] tracking-widest text-white/40">
                MENU / 06
              </span>

              <span className="h-px flex-1 border-t border-dashed border-white/20" />
            </div>

            {/* NAVIGATION */}
            <nav
              aria-label="Mobile navigation"
              className="grid grid-cols-2 gap-2"
            >
              {links.map((item, index) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={handleClose}
                  tabIndex={open ? 0 : -1}
                  className={({ isActive }) =>
                    `bottom-receipt-item group relative flex min-w-0 items-center justify-between gap-2 overflow-hidden rounded-xl border px-3 py-3 transition-all duration-300 ${
                      isActive
                        ? "border-[#E76A77]/50 bg-[#D71932]/20 text-white"
                        : "border-white/[0.08] bg-white/[0.035] text-white/70 hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                    }`
                  }
                  style={{
                    animationDelay: `${250 + index * 75}ms`,
                  }}
                >
                  {({ isActive }) => (
                    <>
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          className={`shrink-0 font-mono text-[9px] ${
                            isActive
                              ? "text-[#FF8994]"
                              : "text-white/30 group-hover:text-[#FF8994]"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="truncate text-xs font-semibold tracking-wide">
                          {item.label}
                        </span>
                      </span>

                      <ArrowUpRight
                        size={15}
                        className={`shrink-0 transition-all duration-300 ${
                          isActive
                            ? "text-[#FF8994]"
                            : "text-white/35 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF8994]"
                        }`}
                      />

                      {isActive && (
                        <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[#FF7885]" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* SOCIAL LINKS */}
            <div
              className="bottom-receipt-item mt-3 rounded-xl border border-white/10 bg-white/[0.045] p-3"
              style={{ animationDelay: "750ms" }}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#FF8994]">
                    Let's Connect
                  </p>

                  <p className="mt-1 text-[9px] text-white/45">
                    Find me across social platforms.
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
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
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-white/30"
                        style={{
                          color: social.color,
                          backgroundColor: social.background,
                        }}
                      >
                        {Icon && <Icon size={15} />}
                      </a>
                    );
                  })}
                </div>
              </div>

              {socialLinks.length === 0 && (
                <p className="mt-2 text-[9px] text-white/45">
                  Social links are currently unavailable.
                </p>
              )}
            </div>

            {/* FOOTER */}
            <div
              className="bottom-receipt-item mt-4 text-center"
              style={{ animationDelay: "900ms" }}
            >
              <div className="mb-3 border-t border-dashed border-white/20" />

              <p className="font-mono text-[8px] tracking-[0.16em] text-white/40">
                THANK YOU FOR VISITING
              </p>

              <p className="mt-1.5 text-[9px] font-semibold text-[#FF8994]">
                Freelancer Sachin · New Delhi, India
              </p>

              <p className="mt-2 text-[8px] tracking-widest text-white/25">
                © {new Date().getFullYear()} TECHSACH
              </p>
            </div>
          </div>

          {/* RECEIPT TEAR EDGE */}
          <div className="bottom-receipt-tear relative h-[12px] shrink-0" />
        </div>
      </aside>
    </>
  );
}
