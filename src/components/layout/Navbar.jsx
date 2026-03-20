import { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = ({ nav, brand }) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(nav[0]?.id || "hero");

  useEffect(() => {
    const onScroll = () => {
      const topOffset = window.scrollY + 160;
      let currentId = nav[0]?.id || "hero";
      nav.forEach((item) => {
        const section = document.getElementById(item.id);
        if (section && section.offsetTop <= topOffset) {
          currentId = item.id;
        }
      });
      setActive(currentId);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [nav]);

  const links = nav.map((item) => (
    <a
      key={item.id}
      href={`#${item.id}`}
      className={`nav-link focus-outline ${active === item.id ? "active" : ""}`.trim()}
      onClick={() => setOpen(false)}
      aria-label={item.label}
    >
      {item.label}
    </a>
  ));

  return (
    <header className="navbar">
      <div className="container">
        <nav className="navbar-shell glass" aria-label="Primary">
          <a href="#hero" className="nav-brand focus-outline" aria-label={brand}>
            {brand}
          </a>
          <div className="nav-links">{links}</div>
          <button
            type="button"
            className="nav-toggle focus-outline"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </nav>
        <AnimatePresence>
          {open ? (
            <Motion.div
              className="mobile-drawer glass"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <div className="mobile-links">{links}</div>
            </Motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
