import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Capabilities from "./pages/Capabilities";
import Builds from "./pages/Builds";
import Process from "./pages/Process";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { NotFound, Privacy, Terms } from "./pages/Plain";
import { pages } from "./site";

export default function App() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = pages.find((p) => p.path === pathname)?.title ?? "Page not found | TecoNico";
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header key={pathname} />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/capabilities" element={<Capabilities />} />
          <Route path="/case-studies" element={<Builds />} />
          <Route path="/process" element={<Process />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
