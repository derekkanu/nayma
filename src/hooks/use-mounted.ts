"use client";

import { useEffect, useState } from "react";

/**
 * Returns `true` once the component has mounted on the client.
 *
 * Useful for avoiding hydration mismatches when rendering UI that depends on
 * client-only state (e.g. the active theme, `window`, or `localStorage`).
 */
export function useMounted() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Flipping a flag on mount is the intended pattern here: it marks the
    // hydration boundary so client-only UI can render safely.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return mounted;
}
