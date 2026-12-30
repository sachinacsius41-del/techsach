import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Button({
  children = "Get Started",
  to = "/contact",
  className = "",
}) {
  return (
    <Link
      to={to}
      className={`premium-button ${className}`}
    >
      <span className="premium-button-text">{children}</span>

      <span className="premium-button-icon">
        <ArrowRight size={19} strokeWidth={2.2} />
      </span>
    </Link>
  );
}