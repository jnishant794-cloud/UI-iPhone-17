"use client";

import { useEffect, useState } from "react";

/**
 * Renders children only after mount. Use for decorative UI that must not
 * participate in SSR (e.g. Framer Motion + inline styles with float precision).
 */
export default function ClientOnly({
  children,
  fallback = null,
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return fallback;
  return children;
}
