
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Cloud,
  House,
  UserRound,
  BriefcaseBusiness,
  Images,
  MessageCircle,
  Code2,
  ShoppingBag,
  Palette,
  Wrench,
  Globe,
} from "lucide-react";
import Container from "../common/Container";

const quickLinks = [
  { label: "Home", to: "/", icon: House },
  { label: "About Us", to: "/about", icon: UserRound },
  { label: "Services", to: "/services", icon: BriefcaseBusiness },
  { label: "Portfolio", to: "/portfolio", icon: Images },
  { label: "Contact", to: "/contact", icon: MessageCircle },
];

const services = [
  { label: "Custom Website Development", icon: Code2 },
  { label: "WordPress Development", icon: Globe },
  { label: "React Development", icon: Code2 },
  { label: "E-commerce Development", icon: ShoppingBag },
  { label: "UI/UX & Figma to Website", icon: Palette },
  { label: "Website Maintenance", icon: Wrench },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const clouds = [
    { className: "footer-cloud-one", top: "8px", size: 78 },
    { className: "footer-cloud-two", top: "43px", size: 105 },
    { className: "footer-cloud-three", top: "17px", size: 58 },
    { className: "footer-cloud-four", top: "70px", size: 85 },
    { className: "footer-cloud-five", top: "5px", size: 48 },
    { className: "footer-cloud-six", top: "54px", size: 68 },
    { className: "footer-cloud-seven", top: "28px", size: 92 },
  ];

  return (
    <footer className="relative isolate overflow-hidden border-t border-[#E7EBE8] bg-[#F5F7F5] text-[#171A1A]">
      <style>{`
        @keyframes footerCloudMove {
          from { transform: translateX(-220px); }
          to { transform: translateX(calc(100vw + 220px)); }
        }

        @keyframes footerCloudFloat {
          0%, 100% { margin-top: 0; }
          50% { margin-top: -9px; }
        }

        .footer-cloud-one { animation: footerCloudMove 48s linear infinite, footerCloudFloat 6s ease-in-out infinite; }
        .footer-cloud-two { animation: footerCloudMove 68s linear infinite, footerCloudFloat 8s ease-in-out infinite; animation-delay: -22s, -2s; }
        .footer-cloud-three { animation: footerCloudMove 55s linear infinite, footerCloudFloat 7s ease-in-out infinite; animation-delay: -38s, -3s; }
        .footer-cloud-four { animation: footerCloudMove 75s linear infinite, footerCloudFloat 9s ease-in-out infinite; animation-delay: -48s, -4s; }
        .footer-cloud-five { animation: footerCloudMove 60s linear infinite, footerCloudFloat 5s ease-in-out infinite; animation-delay: -15s, -1s; }
        .footer-cloud-six { animation: footerCloudMove 82s linear infinite, footerCloudFloat 7s ease-in-out infinite; animation-delay: -55s, -2s; }
        .footer-cloud-seven { animation: footerCloudMove 64s linear infinite, footerCloudFloat 8s ease-in-out infinite; animation-delay: -30s, -3s; }

        .footer-menu-link {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          border: 1px solid transparent;
          border-radius: 12px;
          padding: 8px 10px;
          transition: all 250ms ease;
        }

        .footer-menu-link:hover {
          background: #FFFFFF;
          border-color: #E7EBE8;
          box-shadow: 0 5px 16px rgba(23, 26, 26, 0.06);
          transform: translateX(4px);
        }

        @media (prefers-reduced-motion: reduce) {
          .footer-cloud-one, .footer-cloud-two,
          .footer-cloud-three, .footer-cloud-four,
          .footer-cloud-five, .footer-cloud-six,
          .footer-cloud-seven {
            animation: none;
          }

          .footer-menu-link {
            transition: none;
          }
        }
      `}</style>

      {/* Animated sky */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#E5F0F5] via-[#EEF4F5] to-[#F5F7F5]" />

        {clouds.map((cloud, index) => (
          <div
            key={cloud.className}
            className={`absolute left-0 ${cloud.className} ${
              index % 2 === 0 ? "text-white/90" : "text-white/75"
            }`}
            style={{ top: cloud.top }}
          >
            <Cloud
              size={cloud.size}
              strokeWidth={0}
              fill="currentColor"
            />
          </div>
        ))}
      </div>

      <Container className="relative pb-5 pt-24 sm:pt-28">
        {/* Main footer */}
        <div className="grid gap-8 border-b border-[#DDE4E0] pb-8 lg:grid-cols-[1.35fr_0.7fr_1fr] lg:gap-12">

          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#171A1A] font-mono text-lg font-bold text-white">
                F
              </span>

              <span className="text-lg font-bold tracking-tight">
                Freelancer{" "}
                <span className="text-[#D7263D]">Sachin</span>
              </span>
            </Link>

            <h2 className="mt-5 max-w-sm text-[23px] font-semibold leading-tight tracking-tight sm:text-[26px]">
              Turning ideas into meaningful digital experiences.
            </h2>

            <p className="mt-3 max-w-sm text-xs leading-6 text-[#696F70]">
              Building modern, responsive and high-performing websites
              that help businesses grow and stand out online.
            </p>

            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#171A1A] transition hover:text-[#D7263D]"
            >
              Start a project
              <ArrowUpRight size={15} />
            </Link>
          </div>

          {/* Explore menu */}
          <div>
            <h3 className="mb-4 px-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#6425E8]">
              Explore
            </h3>

            <ul className="space-y-1">
              {quickLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <li key={link.to}>
                    <Link to={link.to} className="footer-menu-link group">
                      <Icon
                        size={15}
                        strokeWidth={1.8}
                        className="shrink-0 text-[#929997] transition group-hover:text-[#D7263D]"
                      />
                      <span className="text-xs font-medium text-[#696F70] transition group-hover:text-[#171A1A]">
                        {link.label}
                      </span>
                      <ArrowUpRight
                        size={13}
                        className="ml-auto text-[#B8BFBC] opacity-0 transition group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Services menu */}
          <div>
            <h3 className="mb-4 px-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#6425E8]">
              What I Do
            </h3>

            <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <li key={service.label}>
                    <Link to="/services" className="footer-menu-link group">
                      <Icon
                        size={14}
                        strokeWidth={1.8}
                        className="shrink-0 text-[#929997] transition group-hover:text-[#D7263D]"
                      />
                      <span className="text-[11px] font-medium text-[#696F70] transition group-hover:text-[#171A1A]">
                        {service.label}
                      </span>
                      <ArrowUpRight
                        size={12}
                        className="ml-auto shrink-0 text-[#B8BFBC] opacity-0 transition group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Contact strip */}
        <div className="flex flex-col gap-5 border-b border-[#DDE4E0] py-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <a
              href="mailto:sachindeveloper63@gmail.com"
              className="flex items-center gap-2 text-[11px] text-[#696F70] transition hover:text-[#D7263D]"
            >
              <Mail size={14} className="text-[#D7263D]" />
              sachindeveloper63@gmail.com
            </a>

            <a
              href="tel:+916386612776"
              className="flex items-center gap-2 text-[11px] text-[#696F70] transition hover:text-[#D7263D]"
            >
              <Phone size={14} className="text-[#D7263D]" />
              +91 6386612776
            </a>

            <a
              href="tel:+916306413314"
              className="flex items-center gap-2 text-[11px] text-[#696F70] transition hover:text-[#D7263D]"
            >
              <Phone size={14} className="text-[#D7263D]" />
              +91 6306413314
            </a>

            <div className="flex items-center gap-2 text-[11px] text-[#696F70]">
              <MapPin size={14} className="text-[#D7263D]" />
              New Delhi, India
            </div>
          </div>

          <Link
            to="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#171A1A] px-5 py-2.5 text-[11px] font-bold text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-[#D7263D] hover:shadow-lg"
          >
            Let's Connect
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Copyright */}
        <div className="flex flex-col justify-between gap-2 pt-5 text-[10px] text-[#858B89] sm:flex-row sm:items-center">
          <p>© {year} Freelancer Sachin. All rights reserved.</p>

          <p>
            Designed & Developed with{" "}
            <span className="font-bold text-[#D7263D]">Purpose.</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
