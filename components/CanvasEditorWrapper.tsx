"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Dynamically import CanvasEditor only on client side
const CanvasEditor = dynamic(() => import("./CanvasEditor").then((mod) => ({ default: mod.CanvasEditor })), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full text-gray-500">
      <p>Loading canvas editor...</p>
    </div>
  ),
});

export function CanvasEditorWrapper() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <p>Loading canvas editor...</p>
      </div>
    );
  }

  return <CanvasEditor />;
}
