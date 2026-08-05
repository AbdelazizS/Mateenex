"use client";

import { useEffect, useRef, useState } from "react";

interface RelativePosition {
  x: number;
  y: number;
}

export function useRelativeMousePosition<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [position, setPosition] = useState<RelativePosition>({ x: 0, y: 0 });

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const handleMove = (e: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setPosition({ x, y });
    };

    const handleLeave = () => setPosition({ x: 0, y: 0 });

    node.addEventListener("mousemove", handleMove);
    node.addEventListener("mouseleave", handleLeave);
    return () => {
      node.removeEventListener("mousemove", handleMove);
      node.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return { ref, position };
}
