"use client";

import { useEffect } from "react";
import { loadAnalytics } from "@/lib/analytics";

/** Starts analytics on page load for visitors who accepted cookies on an earlier visit. */
export default function GoogleAnalytics() {
  useEffect(() => {
    loadAnalytics();
  }, []);

  return null;
}
