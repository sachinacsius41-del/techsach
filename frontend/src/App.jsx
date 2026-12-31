
import { Routes, Route, Link } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";

import MainLayout from "./components/layout/MainLayout";
import AnalyticsTracker from "./components/analytics/AnalyticsTracker";
import FloatingSparkles from "./components/common/FloatingSparkles";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";

import Admin from "./admin/Admin";
import useLenis from "./hooks/useLenis";

function NotFound() {
  return (
    <section className="flex min-h-[65vh] flex-col items-center justify-center bg-[#F8F7F4] px-5 text-center">
      <p className="text-xs font-bold tracking-[0.2em] text-[#A37547]">
        ERROR 404
      </p>

      <h1 className="mt-4 text-3xl font-semibold text-[#29251F]">
        Page Not Found
      </h1>

      <p className="mt-3 text-sm text-[#898176]">
        The page you're looking for doesn't exist or has been moved.
      </p>

      <Link
        to="/"
        className="mt-7 rounded-xl bg-[#29251F] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#A37547]"
      >
        Back to Home
      </Link>
    </section>
  );
}

export default function App() {
  useLenis();

  return (
    <>
      {/* CUSTOM MONGODB ANALYTICS */}
      <AnalyticsTracker />

      {/* GLOBAL FLOATING SPARKLES */}
      <FloatingSparkles />

      <Routes>
        {/* ADMIN */}
        <Route path="/admin/*" element={<Admin />} />

        {/* PUBLIC WEBSITE */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetails />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>

      {/* EXISTING VERCEL ANALYTICS */}
      <Analytics />
    </>
  );
}
