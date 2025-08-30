// useSafeNavigate.js
import { useNavigate } from "react-router-dom";

export function useSafeNavigate() {
  const navigate = useNavigate();

  return (to, options = {}) => {
    // Detect if this page load came from a browser reload
    const navEntry = performance.getEntriesByType("navigation")[0];
    const isReload = navEntry?.type === "reload";

    if (isReload) {
      // Hard navigation cancels the in-flight reload
      if (options.replace) {
        window.location.replace(to);
      } else {
        window.location.assign(to);
      }
    } else {
      // Normal SPA case
      navigate(to, options);
    }
  };
}
