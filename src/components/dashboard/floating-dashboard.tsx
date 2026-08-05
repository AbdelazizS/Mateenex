"use client";

import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Users2,
  ShoppingBag,
  CreditCard,
  Settings,
  Building2,
  ShoppingCart,
  Bot,
  Cloud,
  TrendingUp,
} from "lucide-react";
import { useRelativeMousePosition } from "@/hooks/use-mouse-position";
import { MiniLineChart, MiniDonut } from "@/components/dashboard/mini-chart";
import { CountUpOnView } from "@/components/motion/count-up";

const sidebarIcons = [LayoutDashboard, Users2, ShoppingBag, CreditCard, Settings];

const recentOrders = [
  { name: "Sara Nasser", amount: "AED 12,300" },
  { name: "Omar Farouk", amount: "AED 8,940" },
  { name: "Layla Hassan", amount: "AED 21,050" },
];

const chips = [
  { icon: Building2, label: "CRM", sub: "Management", className: "top-2 -right-4 lg:-right-10", delay: 0 },
  { icon: ShoppingCart, label: "Marketplace", sub: "Platform", className: "top-1/3 -right-8 lg:-right-16", delay: 0.4 },
  { icon: Bot, label: "AI", sub: "Automation", className: "bottom-1/4 -right-4 lg:-right-10", delay: 0.8 },
  { icon: Cloud, label: "Cloud", sub: "Infrastructure", className: "bottom-4 -right-10 lg:-right-20", delay: 1.2 },
];

export function FloatingDashboard() {
  const { ref, position } = useRelativeMousePosition<HTMLDivElement>();

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-xl" style={{ perspective: 1600 }}>
      <motion.div
        className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-lift backdrop-blur-xl sm:p-6"
        animate={{
          rotateX: position.y * -8,
          rotateY: position.x * 10,
        }}
        transition={{ type: "spring", stiffness: 100, damping: 16, mass: 0.4 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="flex items-center justify-between border-b border-white/8 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            <span className="text-sm font-semibold text-white">Dashboard</span>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 text-[11px] font-medium text-success">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
            Live
          </span>
        </div>

        <div className="grid grid-cols-[44px_1fr] gap-4 pt-5">
          <div className="flex flex-col items-center gap-3">
            {sidebarIcons.map((Icon, i) => (
              <div
                key={i}
                className={
                  i === 0
                    ? "flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-white"
                    : "flex h-9 w-9 items-center justify-center rounded-xl text-white/35"
                }
              >
                <Icon className="h-4 w-4" />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2 grid grid-cols-2 gap-3 sm:col-span-1">
              <DashboardStatCard
                label="Total Revenue"
                value={8642200}
                prefix="AED "
                trend="+12.4%"
                chartColor="#0FA3A3"
                points={[10, 18, 14, 24, 20, 30, 26, 34]}
              />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <DashboardStatCard
                label="Active Users"
                value={24532}
                trend="+8.2%"
                chartColor="#D9A441"
                points={[14, 12, 20, 18, 26, 22, 30, 28]}
              />
            </div>

            <div className="col-span-2 rounded-2xl bg-white/[0.03] p-4 sm:col-span-1">
              <p className="text-xs font-medium text-white/50">Recent Orders</p>
              <ul className="mt-3 space-y-2.5">
                {recentOrders.map((order) => (
                  <li key={order.name} className="flex items-center justify-between text-xs">
                    <span className="text-white/70">{order.name}</span>
                    <span className="font-medium text-white">{order.amount}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 flex flex-col items-center justify-center rounded-2xl bg-white/[0.03] p-4 sm:col-span-1">
              <p className="self-start text-xs font-medium text-white/50">Sales by Category</p>
              <div className="mt-2">
                <MiniDonut value={72} delay={0.3} />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {chips.map(({ icon: Icon, label, sub, className, delay }) => (
        <motion.div
          key={label}
          className={`absolute hidden items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 shadow-lift backdrop-blur-xl sm:flex ${className}`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0, y: [0, -12, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: 0.8 + delay },
            x: { duration: 0.6, delay: 0.8 + delay },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay },
          }}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary/15 text-secondary-light">
            <Icon className="h-4 w-4" />
          </span>
          <span>
            <span className="block text-xs font-semibold text-white">{label}</span>
            <span className="block text-[11px] text-white/45">{sub}</span>
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function DashboardStatCard({
  label,
  value,
  prefix = "",
  trend,
  chartColor,
  points,
}: {
  label: string;
  value: number;
  prefix?: string;
  trend: string;
  chartColor: string;
  points: number[];
}) {
  return (
    <div className="rounded-2xl bg-white/[0.03] p-4">
      <p className="text-xs font-medium text-white/50">{label}</p>
      <p className="mt-1.5 text-lg font-bold text-white sm:text-xl">
        {prefix}
        <CountUpOnView end={value} duration={2.2} />
      </p>
      <p className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-success">
        <TrendingUp className="h-3 w-3" />
        {trend} from last month
      </p>
      <div className="mt-2">
        <MiniLineChart points={points} stroke={chartColor} />
      </div>
    </div>
  );
}
