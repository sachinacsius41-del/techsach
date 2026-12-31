
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Github,
  MessageCircle,
  Mail,
  X,
  ArrowDown,
  ArrowUp,
  ChevronDown,
} from "lucide-react";

import MobileMenu from "./MobileMenu";
import logo from "../../assets/dark-logo.png";

const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/freelancer_sachin_web",
    icon: Instagram,
    color: "#E4405F",
    background: "#FFF0F3",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sachin-sharma-6b1529302",
    icon: Linkedin,
    color: "#0A66C2",
    background: "#EDF5FF",
  },
  {
    label: "GitHub",
    href: "https://github.com/Sachin0063-star",
    icon: Github,
    color: "#171717",
    background: "#F1F1F1",
  },
  {
    label: "WhatsApp",
    href: "https://api.whatsapp.com/send/?phone=916306413314&text&type=phone_number&app_absent=0",
    icon: MessageCircle,
    color: "#20A464",
    background: "#EDFAF2",
  },
  {
    label: "Email",
  href: "mailto:sachindeveloper63@gmail.com",
    icon: Mail,
    color: "#D71932",
    background: "#FFF0F1",
  },
];

// PREMIUM NAVBAR GLINTS
const navbarSparkles = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${(i * 47.37 + 7) % 100}%`,
  top: `${(i * 31.73 + 13) % 100}%`,
  size: 5 + (i % 4) * 2,
  delay: `${-((i * 1.73) % 9)}s`,
  duration: `${4 + (i % 5)}s`,
}));

export default function Navbar() {
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [laptopOpen, setLaptopOpen] = useState(false);
  const [socialOpen, setSocialOpen] = useState(false);

  const [headerVisible, setHeaderVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  const [indicator, setIndicator] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    visible: false,
  });

  const [indicatorReady, setIndicatorReady] = useState(false);

  const navRef = useRef(null);
  const linkRefs = useRef([]);
  const socialRef = useRef(null);
  const laptopMenuRef = useRef(null);

  const activeIndex = navigation.findIndex((item) => {
    if (item.to === "/") return location.pathname === "/";

    return (
      location.pathname === item.to ||
      location.pathname.startsWith(`${item.to}/`)
    );
  });

  // DESKTOP NAVIGATION INDICATOR
  const moveIndicator = (index) => {
    const link = linkRefs.current[index];

    if (!navRef.current || !link) return;

    setIndicator({
      left: link.offsetLeft,
      top: link.offsetTop,
      width: link.offsetWidth,
      height: link.offsetHeight,
      visible: true,
    });
  };

  const resetIndicator = () => {
    if (activeIndex >= 0) {
      moveIndicator(activeIndex);
    } else {
      setIndicator((prev) => ({
        ...prev,
        visible: false,
      }));
    }
  };

  useEffect(() => {
    let secondFrame;

    const firstFrame = requestAnimationFrame(() => {
      resetIndicator();

      secondFrame = requestAnimationFrame(() => {
        setIndicatorReady(true);
      });
    });

    window.addEventListener("resize", resetIndicator);

    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
      window.removeEventListener("resize", resetIndicator);
    };
  }, [activeIndex, location.pathname]);

  // FIXED HEADER: HIDE DOWN / SHOW UP
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = Math.max(0, window.scrollY);
      const difference = currentScrollY - lastScrollY;

      setScrolled(currentScrollY > 30);

      if (currentScrollY <= 80) {
        setHeaderVisible(true);
        lastScrollY = currentScrollY;
        return;
      }

      if (Math.abs(difference) < 5) return;

      setHeaderVisible(difference < 0);
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // KEEP HEADER OPEN WHILE MENUS ARE OPEN
  useEffect(() => {
    if (mobileOpen || laptopOpen) {
      setHeaderVisible(true);
    }
  }, [mobileOpen, laptopOpen]);

  // CLOSE MENUS AFTER ROUTE CHANGE
  useEffect(() => {
    setMobileOpen(false);
    setLaptopOpen(false);
    setSocialOpen(false);
  }, [location.pathname]);

  // CLOSE MENUS WHEN CLICKING OUTSIDE
  useEffect(() => {
    const handleOutside = (event) => {
      if (
        laptopMenuRef.current &&
        !laptopMenuRef.current.contains(event.target)
      ) {
        setLaptopOpen(false);
      }

      if (
        socialRef.current &&
        !socialRef.current.contains(event.target)
      ) {
        setSocialOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setLaptopOpen(false);
        setMobileOpen(false);
        setSocialOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 w-full border-0 bg-white/95 backdrop-blur-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          headerVisible ? "translate-y-0" : "-translate-y-full"
        } ${
          scrolled
            ? "shadow-[0_4px_24px_rgba(6,43,45,0.07)]"
            : "shadow-none"
        }`}
      >



       {/* PREMIUM NAVBAR GLINTS */}
<div
  aria-hidden="true"
  className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
>
  <style>{`
    @keyframes techsachGlint {
      0%, 100% {
        opacity: 0;
        transform: scale(0.45) rotate(0deg);
      }
      35% {
        opacity: 0.3;
        transform: scale(0.8) rotate(20deg);
      }
      50% {
        opacity: 0.7;
        transform: scale(1.15) rotate(45deg);
      }
      70% {
        opacity: 0.2;
        transform: scale(0.8) rotate(65deg);
      }
    }

    .techsach-glint {
      animation: techsachGlint var(--duration) ease-in-out var(--delay) infinite;
      will-change: opacity, transform;
    }

    @media (prefers-reduced-motion: reduce) {
      .techsach-glint {
        animation: none;
        opacity: 0.3;
      }
    }
  `}</style>

  {navbarSparkles.map((sparkle) => (
    <span
      key={sparkle.id}
      className="techsach-glint absolute"
      style={{
        left: sparkle.left,
        top: sparkle.top,
        width: `${sparkle.size}px`,
        height: `${sparkle.size}px`,
        "--duration": sparkle.duration,
        "--delay": sparkle.delay,
      }}
    >
      <span
        className="absolute inset-0 rotate-45 rounded-[1px] bg-[#343B68]"
        style={{
          clipPath: "polygon(50% 0%, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0% 50%, 38% 38%)",
          boxShadow: "0 0 5px rgba(52,59,104,0.35)",
        }}
      />
    </span>
  ))}
</div>

        <div
          className={`relative z-10 mx-auto flex max-w-[1440px] items-center justify-between px-5 transition-all duration-300 sm:px-8 lg:px-12 ${
            scrolled ? "h-[66px]" : "h-[76px]"
          }`}
        >
          {/* TECHSACH LOGO */}
          <Link
            to="/"
            aria-label="Techsach home"
            className="flex min-w-0 shrink-0 items-center"
          >
            <img
              src={logo}
              alt="TECHSACH"
              className="h-[300px] w-[300px] shrink-0 object-contain transition-transform duration-300 hover:scale-[1.03]"
            />
          </Link>

          {/* LARGE DESKTOP NAVBAR */}
          <nav
            ref={navRef}
            onMouseLeave={resetIndicator}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                resetIndicator();
              }
            }}
            aria-label="Desktop navigation"
            className="relative isolate hidden items-center gap-0 rounded-full border border-[#E7EBE8] bg-[#F5F7F5]/80 p-1.5 shadow-[0_3px_12px_rgba(6,43,45,0.04)] xl:flex"
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute z-0 rounded-full border border-[#062B2D]/10 bg-white shadow-[0_3px_12px_rgba(6,43,45,0.09)] ${
                indicatorReady
                  ? "transition-[left,top,width,height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  : ""
              }`}
              style={{
                left: indicator.left,
                top: indicator.top,
                width: indicator.width,
                height: indicator.height,
                opacity: indicator.visible ? 1 : 0,
              }}
            />

            {navigation.map((item, index) => (
              <NavLink
                key={item.to}
                ref={(element) => {
                  linkRefs.current[index] = element;
                }}
                to={item.to}
                end={item.to === "/"}
                onMouseEnter={() => moveIndicator(index)}
                onFocus={() => moveIndicator(index)}
                className={({ isActive }) =>
                  `relative z-10 whitespace-nowrap rounded-full px-3 py-3 text-[13px] font-semibold transition-colors duration-300 xl:px-4 ${
                    isActive
                      ? "text-[#062B2D]"
                      : "text-[#596769] hover:text-[#062B2D]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* RIGHT SIDE ACTIONS */}
          <div className="flex shrink-0 items-center gap-3">
            {/* CONNECT BUTTON */}
            <div ref={socialRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setSocialOpen((prev) => !prev)}
                aria-expanded={socialOpen}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-bold text-white shadow-[0_8px_20px_rgba(6,43,45,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D71932] ${
                  socialOpen ? "bg-[#D71932]" : "bg-[#062B2D]"
                }`}
              >
                Connect

                <ChevronDown
                  size={16}
                  strokeWidth={2.2}
                  className={`transition-transform duration-300 ${
                    socialOpen ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>

              {socialOpen && (
                <div className="absolute right-0 top-[calc(100%+12px)] z-[110] w-[270px] rounded-2xl border border-[#E7EBE8] bg-white p-3 shadow-[0_12px_35px_rgba(6,43,45,0.14)]">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-[#062B2D]">
                        Let's Connect
                      </h3>
                      <p className="text-[10px] text-[#899292]">
                        Find me on social media
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSocialOpen(false)}
                      aria-label="Close social links"
                      className="flex h-7 w-7 items-center justify-center rounded-full text-[#788182] hover:bg-[#FFF0F1] hover:text-[#D71932]"
                    >
                      <X size={15} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2">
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
                          className="flex h-10 w-10 items-center justify-center rounded-xl transition duration-200 hover:-translate-y-1"
                          style={{
                            color: social.color,
                            backgroundColor: social.background,
                          }}
                        >
                          <Icon size={19} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* MOBILE HAMBURGER */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen ? "Close mobile menu" : "Open mobile menu"
              }
              aria-expanded={mobileOpen}
              className={`flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-[5px] rounded-xl bg-[#062B2D] transition-colors duration-300 hover:bg-[#D71932] md:hidden ${
                mobileOpen ? "bg-[#D71932]" : ""
              }`}
            >
              <span
                className={`h-[2.5px] w-6 rounded-full bg-white transition-all duration-300 ${
                  mobileOpen ? "translate-y-[7.5px] rotate-45" : ""
                }`}
              />

              <span
                className={`h-[2.5px] w-6 rounded-full bg-white transition-all duration-300 ${
                  mobileOpen ? "scale-x-0 opacity-0" : ""
                }`}
              />

              <span
                className={`h-[2.5px] w-6 rounded-full bg-white transition-all duration-300 ${
                  mobileOpen
                    ? "-translate-y-[7.5px] -rotate-45"
                    : ""
                }`}
              />
            </button>

            {/* SMALL DESKTOP / LAPTOP HAMBURGER */}
            <div
              ref={laptopMenuRef}
              className="relative hidden md:block xl:hidden"
            >
              <button
                type="button"
                onClick={() => setLaptopOpen((prev) => !prev)}
                aria-label={
                  laptopOpen ? "Close laptop menu" : "Open laptop menu"
                }
                aria-expanded={laptopOpen}
                className={`flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-xl bg-[#062B2D] shadow-[0_5px_15px_rgba(6,43,45,0.15)] transition-colors duration-300 hover:bg-[#D71932] ${
                  laptopOpen ? "bg-[#D71932]" : ""
                }`}
              >
                <span
                  className={`h-[2.5px] w-6 rounded-full bg-white transition-all duration-300 ${
                    laptopOpen
                      ? "translate-y-[7.5px] rotate-45"
                      : ""
                  }`}
                />

                <span
                  className={`h-[2.5px] w-6 rounded-full bg-white transition-all duration-300 ${
                    laptopOpen ? "scale-x-0 opacity-0" : ""
                  }`}
                />

                <span
                  className={`h-[2.5px] w-6 rounded-full bg-white transition-all duration-300 ${
                    laptopOpen
                      ? "-translate-y-[7.5px] -rotate-45"
                      : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* LAPTOP / SMALL DESKTOP EXPANDING NAVBAR */}
        <div
          className={`absolute right-6 top-full z-20 hidden justify-end pt-3 transition-all duration-300 md:flex xl:hidden lg:right-12 ${
            laptopOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-3 opacity-0 pointer-events-none"
          }`}
        >
          <nav
            aria-label="Laptop navigation"
            className="grid w-[min(88vw,850px)] grid-cols-[1fr_3.5rem] items-center overflow-hidden rounded-xl bg-[#062B2D] shadow-[0_12px_35px_rgba(6,43,45,0.25)]"
          >
            {/* HORIZONTAL NAVIGATION LINKS */}
            <div
              className={`flex min-w-0 items-center justify-around overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                laptopOpen
                  ? "translate-x-0 opacity-100"
                  : "translate-x-full opacity-0"
              }`}
            >
              {navigation.map((item, index) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setLaptopOpen(false)}
                  style={{
                    transitionDelay: laptopOpen
                      ? `${(navigation.length - 1 - index) * 55}ms`
                      : "0ms",
                  }}
                  className={({ isActive }) =>
                    `whitespace-nowrap border-b-2 px-2 py-5 text-xs font-semibold transition-all duration-300 sm:px-3 lg:text-sm ${
                      isActive
                        ? "border-white text-white"
                        : "border-transparent text-white/75 hover:border-white hover:text-white"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            {/* DECORATIVE SPARKLE */}
            <div className="flex h-full items-center justify-center">
              <span className="text-lg text-white/80">✦</span>
            </div>
          </nav>
        </div>
      </header>

      {/* MOBILE FULL-SCREEN MENU */}
      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        socialLinks={socialLinks}
      />
    </>
  );
}
