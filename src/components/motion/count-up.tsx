"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";

interface CountUpOnViewProps {
  end: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function CountUpOnView({ end, suffix = "", duration = 2, className }: CountUpOnViewProps) {
  const [started, setStarted] = useState(false);

  return (
    <motion.span
      className={className}
      onViewportEnter={() => setStarted(true)}
      viewport={{ once: true, amount: 0.6 }}
    >
      {started ? (
        <CountUp end={end} duration={duration} suffix={suffix} />
      ) : (
        <>0{suffix}</>
      )}
    </motion.span>
  );
}
