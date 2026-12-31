
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";
import adminAuthService from "../services/adminAuthService";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setBusy(true);

    try {
      const response = await adminAuthService.login({
        email: email.trim().toLowerCase(),
        password,
      });

      console.log("TECHSACH admin login successful:", {
        status: response.status,
        message: response.data?.message,
      });

      // Remove token left by the previous localStorage-based auth flow.
      localStorage.removeItem("techsach_admin_token");

      navigate("/admin", { replace: true });
    } catch (err) {
      console.group("TECHSACH ADMIN LOGIN ERROR");

      console.log("Full error:", err);
      console.log(
        "Request URL:",
        `${err.config?.baseURL || ""}${err.config?.url || ""}`
      );
      console.log("Response status:", err.response?.status);
      console.log(
  "Response data:",
  JSON.stringify(err.response?.data, null, 2)
);
      console.log("Error code:", err.code);
      console.log("Error message:", err.message);

      console.groupEnd();

      const responseMessage = err.response?.data?.message;

      setError(
        responseMessage ||
          (err.response
            ? `Login failed (${err.response.status}). Please try again.`
            : "Cannot reach the server. Check your API URL and backend status.")
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="admin-login-page">
      <style>{`
        .admin-login-page {
          --brand-dark: #003B36;
          --brand-green: #07564E;
          --brand-light: #F5F7F5;
          --brand-border: #E7EBE8;
          --brand-gold: #A37547;

          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          min-height: 100dvh;
          width: 100%;
          overflow: hidden;
          padding: 48px 20px;
          background: var(--brand-light);
          font-family: inherit;
        }

        .admin-login-decoration {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(1px);
        }

        .admin-login-decoration.one {
          width: 360px;
          height: 360px;
          top: -190px;
          left: -130px;
          background: rgba(7, 86, 78, 0.09);
        }

        .admin-login-decoration.two {
          width: 420px;
          height: 420px;
          right: -200px;
          bottom: -220px;
          background: rgba(163, 117, 71, 0.10);
        }

        .admin-login-scene {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 460px;
          margin: auto;
        }

        .admin-login-card {
          position: relative;
          width: 100%;
          padding: clamp(25px, 6vw, 46px);
          overflow: hidden;
          border: 1px solid rgba(0, 59, 54, 0.12);
          border-radius: 20px;
          background: var(--brand-dark);
          color: white;
          box-shadow: 0 25px 70px rgba(0, 59, 54, 0.15);
        }

        .admin-login-card::before {
          content: "";
          position: absolute;
          width: 220px;
          height: 220px;
          top: -140px;
          right: -90px;
          border: 1px solid rgba(255,255,255,.10);
          border-radius: 50%;
          pointer-events: none;
        }

        .admin-login-card::after {
          content: "";
          position: absolute;
          width: 160px;
          height: 160px;
          top: -110px;
          right: -55px;
          border: 1px solid rgba(163,117,71,.45);
          border-radius: 50%;
          pointer-events: none;
        }

        .admin-login-back {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-bottom: clamp(28px, 5vw, 42px);
          color: rgba(255,255,255,.72);
          font-size: 12px;
          font-weight: 500;
          text-decoration: none;
          transition: color .2s ease;
        }

        .admin-login-back:hover {
          color: #D8B58E;
        }

        .admin-login-brand {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-bottom: 25px;
        }

        .admin-login-brand-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 46px;
          height: 46px;
          flex-shrink: 0;
          border: 1px solid rgba(163,117,71,.5);
          border-radius: 12px;
          background: rgba(163,117,71,.15);
          color: #D8B58E;
        }

        .admin-login-brand-name {
          color: white;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2.5px;
        }

        .admin-login-brand-caption {
          margin-top: 4px;
          color: rgba(255,255,255,.55);
          font-size: 10px;
          letter-spacing: 1px;
        }

        .admin-login-heading {
          margin: 0;
          color: white;
          font-size: clamp(27px, 5vw, 36px);
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: -1px;
        }

        .admin-login-subtitle {
          margin: 12px 0 32px;
          color: rgba(255,255,255,.65);
          font-size: 13px;
          line-height: 1.7;
        }

        .admin-login-label {
          display: block;
          margin-bottom: 9px;
          color: rgba(255,255,255,.9);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: .2px;
        }

        .admin-login-input {
          display: block;
          width: 100%;
          height: 52px;
          margin-bottom: 23px;
          padding: 0 15px;
          border: 1px solid rgba(255,255,255,.13);
          border-radius: 9px;
          outline: none;
          background: rgba(255,255,255,.08);
          color: white;
          font-family: inherit;
          font-size: 13px;
          transition: border-color .2s ease, background .2s ease;
          box-shadow: none;
        }

        .admin-login-input::placeholder {
          color: rgba(255,255,255,.42);
        }

        .admin-login-input:focus {
          border-color: var(--brand-gold);
          outline: none;
          background: rgba(255,255,255,.11);
          box-shadow: none;
        }

        .admin-login-input:-webkit-autofill,
        .admin-login-input:-webkit-autofill:hover,
        .admin-login-input:-webkit-autofill:focus {
          -webkit-text-fill-color: white;
          -webkit-box-shadow: 0 0 0 1000px #164B45 inset;
          transition: background-color 9999s ease-out;
        }

        .admin-login-password {
          position: relative;
        }

        .admin-login-password .admin-login-input {
          padding-right: 52px;
        }

        .admin-login-toggle {
          position: absolute;
          top: 50%;
          right: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          transform: translateY(-50%);
          border: 0;
          border-radius: 7px;
          background: transparent;
          color: rgba(255,255,255,.65);
          cursor: pointer;
          transition: color .2s ease;
        }

        .admin-login-toggle:hover {
          color: #D8B58E;
        }

        .admin-login-error {
          margin-top: 17px;
          padding: 12px 14px;
          border: 1px solid rgba(248,113,113,.25);
          border-radius: 8px;
          background: rgba(239,68,68,.12);
          color: #FCA5A5;
          font-size: 12px;
          line-height: 1.5;
        }

        .admin-login-submit {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          min-height: 53px;
          margin-top: 27px;
          border: 1px solid var(--brand-gold);
          border-radius: 9px;
          background: var(--brand-gold);
          color: white;
          font-family: inherit;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: .5px;
          cursor: pointer;
          transition: background .2s ease, transform .2s ease;
        }

        .admin-login-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          background: #8C633D;
        }

        .admin-login-submit:disabled {
          opacity: .6;
          cursor: not-allowed;
        }

        .admin-login-security {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 24px;
          color: rgba(255,255,255,.58);
          font-size: 10px;
          letter-spacing: .3px;
        }

        .admin-login-footer {
          margin-top: 24px;
          color: #75827D;
          font-size: 11px;
          text-align: center;
        }

        .admin-login-footer span {
          color: var(--brand-gold);
          font-weight: 700;
        }

        @media (max-width: 480px) {
          .admin-login-page {
            align-items: center;
            padding: 28px 16px;
          }

          .admin-login-card {
            border-radius: 16px;
          }

          .admin-login-subtitle {
            margin-bottom: 27px;
          }

          .admin-login-input {
            height: 49px;
            margin-bottom: 20px;
          }

          .admin-login-submit {
            min-height: 50px;
            margin-top: 23px;
          }

          .admin-login-decoration.one {
            width: 240px;
            height: 240px;
            top: -120px;
            left: -120px;
          }

          .admin-login-decoration.two {
            width: 270px;
            height: 270px;
            right: -160px;
            bottom: -130px;
          }
        }

        @media (max-height: 650px) and (min-width: 481px) {
          .admin-login-page {
            align-items: flex-start;
            padding-top: 25px;
            padding-bottom: 25px;
          }

          .admin-login-card {
            padding-top: 28px;
            padding-bottom: 28px;
          }

          .admin-login-back {
            margin-bottom: 22px;
          }

          .admin-login-subtitle {
            margin-bottom: 20px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .admin-login-card *,
          .admin-login-page * {
            transition: none !important;
          }
        }
      `}</style>

      <div className="admin-login-decoration one" />
      <div className="admin-login-decoration two" />

      <div className="admin-login-scene">
        <form
          className="admin-login-card"
          onSubmit={handleSubmit}
        >
          <Link to="/" className="admin-login-back">
            <ArrowLeft size={15} />
            Back to website
          </Link>

          <div className="admin-login-brand">
            <div className="admin-login-brand-icon">
              <ShieldCheck size={23} />
            </div>

            <div>
              <div className="admin-login-brand-name">
                TECHSACH.IN
              </div>
              <div className="admin-login-brand-caption">
                ADMINISTRATION PANEL
              </div>
            </div>
          </div>

          <h1 className="admin-login-heading">
            Admin Login Here
          </h1>

          <p className="admin-login-subtitle">
            Welcome back! Sign in to access your admin workspace.
          </p>

          <label
            htmlFor="admin-email"
            className="admin-login-label"
          >
            Email address
          </label>

          <input
            id="admin-email"
            className="admin-login-input"
            type="email"
            placeholder="Enter your email address"
            autoComplete="username"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label
            htmlFor="admin-password"
            className="admin-login-label"
          >
            Password
          </label>

          <div className="admin-login-password">
            <input
              id="admin-password"
              className="admin-login-input"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              className="admin-login-toggle"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>

          {error && (
            <p className="admin-login-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="admin-login-submit"
          >
            {busy ? "Signing in..." : "Sign In to Dashboard"}
          </button>

          <div className="admin-login-security">
            <ShieldCheck size={14} />
            Secure administrator access
          </div>
        </form>

        <p className="admin-login-footer">
          © {new Date().getFullYear()} <span>TECHSACH.IN</span>
          {" "}All rights reserved.
        </p>
      </div>
    </main>
  );
}
