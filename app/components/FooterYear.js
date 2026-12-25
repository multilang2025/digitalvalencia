"use client";
import { useEffect, useState } from "react";

// Footer year. The HTML carries the year of the build (next.config.js, NEXT_PUBLIC_BUILD_YEAR); in the
// browser it turns to the current year by itself, so 1 January needs no new deploy. Footer.js is a client
// component: calling new Date() there during hydration would not match the HTML once the year has changed.
export default function FooterYear() {
  const [year, setYear] = useState(process.env.NEXT_PUBLIC_BUILD_YEAR);
  useEffect(() => { setYear(String(new Date().getFullYear())); }, []);
  return <>{year}</>;
}
