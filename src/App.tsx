import { lazy, Suspense, useLayoutEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar/navbar";
import Home from "./components/Pages/home";

const Blog = lazy(() => import("./components/Pages/blog"));
const BlogPost = lazy(() => import("./components/Pages/blogPost"));
const CaseStudy = lazy(() => import("./components/Pages/CaseStudy"));
const Projects = lazy(() => import("./components/Pages/projects"));

function Portfolio() {
  const { pathname, hash, key } = useLocation();
  const sectionKey = pathname === "/" ? key : null;
  useLayoutEffect(() => {
    const section = document.getElementById(hash.slice(1));
    if (section instanceof HTMLDetailsElement) {
      section.open = true;
      section.querySelector("summary")?.focus({ preventScroll: true });
    }
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, sectionKey]);

  return (
    <>
      <Navbar />
      <Suspense fallback={<p role="status" className="text-center py-10">Loading…</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<CaseStudy key={pathname} />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default function App() {
  return <BrowserRouter><Portfolio /></BrowserRouter>;
}
