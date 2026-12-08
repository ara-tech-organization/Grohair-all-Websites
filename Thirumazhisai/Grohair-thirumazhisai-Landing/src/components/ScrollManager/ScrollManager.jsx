import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { NAV_SECTIONS } from "../Header/navSections";

const SECTION_IDS = new Set(NAV_SECTIONS.map((s) => s.id));

// Scrolls to the top on every route change, or to the section matching the
// URL path when one is present (e.g. navigating to /treatments from another page).
const ScrollManager = () => {
  const location = useLocation();

  useEffect(() => {
    const id = location.pathname.slice(1);
    if (SECTION_IDS.has(id)) {
      const timer = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname]);

  return null;
};

export default ScrollManager;
