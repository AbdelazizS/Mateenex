"use client";

import dynamic from "next/dynamic";

const Preloader = dynamic(() => import("./preloader").then((mod) => mod.Preloader), {
  ssr: false,
});

export function PreloaderMount() {
  return <Preloader />;
}
