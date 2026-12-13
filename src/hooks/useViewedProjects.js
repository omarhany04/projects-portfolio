import { useCallback, useState } from "react";

const STORAGE_KEY = "viewedProjectIds";

const readStoredIds = () => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
};

/**
 * Remembers which projects a visitor has opened (demo / GitHub / website),
 * so a check mark can be shown on cards they've already reviewed.
 */
const useViewedProjects = () => {
  const [viewedIds, setViewedIds] = useState(readStoredIds);

  const markViewed = useCallback((projectId) => {
    setViewedIds((currentIds) => {
      if (currentIds.includes(projectId)) {
        return currentIds;
      }

      const nextIds = [...currentIds, projectId];

      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextIds));
      } catch {
        // Storage can be unavailable (private mode); the check mark still shows for this visit.
      }

      return nextIds;
    });
  }, []);

  const isViewed = useCallback((projectId) => viewedIds.includes(projectId), [viewedIds]);

  return { isViewed, markViewed };
};

export default useViewedProjects;
