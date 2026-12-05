"use client";

import { useEffect } from "react";
import { useSelector } from "react-redux";
import { selectTheme } from "@/lib/features/themeSlice";

// Reads theme from Redux and applies it to <html data-theme="...">.
// All colours in globals.css switch based on this attribute.
export default function ThemeApplier() {
  const mode = useSelector(selectTheme);
  useEffect(() => {
    document.documentElement.dataset.theme = mode;
  }, [mode]);
  return null;
}
