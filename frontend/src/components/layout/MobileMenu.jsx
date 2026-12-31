
import { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ArrowUpRight,
  X,
  House,
  UserRound,
  BriefcaseBusiness,
  FolderKanban,
  BookOpen,
  Mail,
} from "lucide-react";
import logo from "../../assets/dark-logo.png";

const links = [
  { label: "Home", to: "/", icon: House },
  { label: "About", to: "/about", icon: UserRound },
  { label: "Services", to: "/services", icon: BriefcaseBusiness },
  { label: "Portfolio", to: "/portfolio", icon: FolderKanban },
  { label: "Blog", to: "/blog", icon: BookOpen },
  { label: "Contact", to: "/contact", icon: Mail },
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
          background-color: #F8F7F3;
          background-image: radial-gradient(
            circle at 7px 0,
            transparent 6px,
            #F8F7F3 6.5px
          );
          background-size: 14px 14px;
          background-position: 0 0;
          background-repeat: repeat-x;
        }

        .bottom-receipt-scroll {
          scrollbar-width: thin;
          scrollbar-color: rgba(0,59,54,.2) transparent;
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
        className={`fixed inset-0 z-[99] bg-[#102522]/35 backdrop-blur-[5px] transition-all duration-500 md:hidden ${
          open
            ? "visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      />

      {/* LIGHT BOTTOM MENU */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        className={`fixed bottom-2 left-2 right-2 z-[100] mx-auto flex max-h-[88dvh] w-auto max-w-[480px] flex-col overflow-hidden rounded-[22px] border border-[#E3E8E3] bg-[#F8F7F3] shadow-[0_-15px_65px_rgba(0,35,30,0.16)] transition-[opacity,transform] duration-300 md:hidden ${
          open
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-8 scale-[0.98] opacity-0"
        }`}
      >
        {/* FULL LOGO HEADER */}
        <div className="relative shrink-0 border-b border-[#E8EAE5] bg-gradient-to-b from-white to-[#F8F7F3] px-4 py-1">
          <div className="flex items-center justify-center">
            <Link
              to="/"
              onClick={handleClose}
              tabIndex={open ? 0 : -1}
              aria-label="TECHSACH home"
              className="flex h-[80px] flex-1 items-center justify-center"
            >
              <img
                src={logo}
                alt="TECHSACH"
                className="h-[100px] w-auto max-w-[300px] object-contain"
              />
            </Link>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close navigation"
              tabIndex={open ? 0 : -1}
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl border border-[#E5E8E2] bg-white text-[#003B36] shadow-sm transition-all duration-300 hover:rotate-90 hover:border-[#D7263D]/30 hover:bg-[#D7263D] hover:text-white"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* RECEIPT CONTENT */}
        <div
          className={`bottom-receipt flex min-h-0 flex-col overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F9F8F4] to-[#F1F4EF] ${
            open ? "receipt-open" : ""
          }`}
        >
          <div className="bottom-receipt-scroll min-h-0 overflow-y-auto overscroll-contain px-4 pb-4 pt-3">

            {/* BRAND TAGLINE */}
            <div
              className="bottom-receipt-item mb-3 flex flex-col items-center"
              style={{ animationDelay: "100ms" }}
            >
              <p className="text-center text-[8px] font-semibold uppercase tracking-[0.2em] text-[#D7263D]">
                Digital experiences. Built with purpose.
              </p>
            </div>

            {/* RECEIPT DIVIDER */}
            <div
              className="bottom-receipt-item mb-3 flex items-center gap-3"
              style={{ animationDelay: "180ms" }}
            >
              <span className="h-px flex-1 border-t border-dashed border-[#003B36]/20" />
              <span className="h-px flex-1 border-t border-dashed border-[#003B36]/20" />
            </div>

            {/* NAVIGATION */}
            <nav
              aria-label="Mobile navigation"
              className="grid grid-cols-2 gap-2"
            >
              {links.map((item, index) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    onClick={handleClose}
                    tabIndex={open ? 0 : -1}
                    className={({ isActive }) =>
                      `bottom-receipt-item group relative flex min-w-0 items-center gap-2.5 overflow-hidden rounded-xl border px-3 py-3.5 transition-all duration-300 ${
                        isActive
                          ? "border-[#003B36]/20 bg-[#003B36] text-white shadow-[0_5px_18px_rgba(0,59,54,0.12)]"
                          : "border-[#E7EBE8] bg-white/80 text-[#343B3A] hover:border-[#003B36]/25 hover:bg-[#EDF4F1] hover:text-[#003B36]"
                      }`
                    }
                    style={{
                      animationDelay: `${250 + index * 75}ms`,
                    }}
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${
                            isActive
                              ? "bg-white/10 text-[#FFB1B8]"
                              : "bg-[#F0F3EF] text-[#003B36] group-hover:bg-[#DCEBE4] group-hover:text-[#D7263D]"
                          }`}
                        >
                          <Icon size={18} strokeWidth={1.8} />
                        </span>

                        <span className="min-w-0 flex-1 truncate text-xs font-semibold tracking-wide">
                          {item.label}
                        </span>

                        <ArrowUpRight
                          size={15}
                          className={`shrink-0 transition-all duration-300 ${
                            isActive
                              ? "text-white"
                              : "text-[#9AA39E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D7263D]"
                          }`}
                        />

                        {isActive && (
                          <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[#FF8994]" />
                        )}
                      </>
                    )}
                  </NavLink>
                );
              })}
            </nav>

            {/* SOCIAL LINKS */}
            <div
              className="bottom-receipt-item mt-3 rounded-xl border border-[#E7EBE8] bg-white/80 p-3 shadow-[0_5px_20px_rgba(0,59,54,0.035)]"
              style={{ animationDelay: "750ms" }}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#003B36]">
                    Let's Connect
                  </p>

                  <p className="mt-1 text-[9px] text-[#858B89]">
                    Find me across social platforms.
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {socialLinks.map((social) => {
                    const SocialIcon = social.icon;

                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={social.label}
                        aria-label={social.label}
                        tabIndex={open ? 0 : -1}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E7EBE8] bg-[#F8F9F6] transition-all duration-300 hover:-translate-y-1 hover:border-[#003B36]/30 hover:bg-[#EDF4F1]"
                        style={{
                          color: social.color,
                        }}
                      >
                        {SocialIcon && <SocialIcon size={15} />}
                      </a>
                    );
                  })}
                </div>
              </div>

              {socialLinks.length === 0 && (
                <p className="mt-2 text-[9px] text-[#858B89]">
                  Social links are currently unavailable.
                </p>
              )}
            </div>

            {/* FOOTER */}
            <div
              className="bottom-receipt-item mt-4 text-center"
              style={{ animationDelay: "900ms" }}
            >
              <div className="mb-3 border-t border-dashed border-[#003B36]/20" />

              <p className="font-mono text-[8px] tracking-[0.16em] text-[#929A96]">
                THANK YOU FOR VISITING
              </p>

              <p className="mt-1.5 text-[9px] font-semibold text-[#003B36]">
                Techsach · New Delhi, India
              </p>

              <p className="mt-2 text-[8px] tracking-widest text-[#A5ADA8]">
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
