"use client";

import { usePathname } from "next/navigation";
import { header } from "../lib/site";

export default function Header({ nav, phone }) {
  const pathname = usePathname();
  // Normalize "/foo/" -> "/foo" so it matches nav hrefs; keep root as "/".
  const active = pathname === "/" ? "/" : pathname.replace(/\/$/, "");

  return <div dangerouslySetInnerHTML={{ __html: header(active, nav, phone) }} />;
}
