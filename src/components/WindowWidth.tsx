"use client";

import { useWindowWidth } from "@/hooks/useWindowWidth";

export function WindowWidth() {
  const width = useWindowWidth();

  if (width === null) return null;
  return (
    <div>
      <p>Window Width: {width}px</p>
    </div>
  );
}
