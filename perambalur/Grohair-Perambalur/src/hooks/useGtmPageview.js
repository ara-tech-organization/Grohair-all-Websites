import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Pushes a virtual pageview to the GTM dataLayer whenever a page mounts or
// its URL changes — the SPA equivalent of a fresh page load per route.
export default function useGtmPageview(pageTitle) {
  const location = useLocation();

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "page_view",
      page_path: location.pathname + location.search,
      page_title: pageTitle,
    });
  }, [location.pathname, location.search, pageTitle]);
}
