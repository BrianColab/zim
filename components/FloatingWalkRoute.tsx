"use client";

import { useEffect, useState } from "react";
import RouteDialog from "./RouteDialog";

export default function FloatingWalkRoute() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("zim:open-walk-route", show);
    return () => window.removeEventListener("zim:open-walk-route", show);
  }, []);

  return open ? (
    <RouteDialog title="Walk to Algonquin College" destination="Algonquin College Ottawa" onClose={() => setOpen(false)} />
  ) : null;
}
