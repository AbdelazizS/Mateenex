import { LayoutDashboard, Users2, ShoppingBag, CreditCard, Settings, TrendingUp, Lock } from "lucide-react";
import { MiniLineChart, MiniDonut } from "@/components/dashboard/mini-chart";
import { CountUpOnView } from "@/components/motion/count-up";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n-config";

const sidebarIcons = [LayoutDashboard, Users2, ShoppingBag, CreditCard, Settings];

const collaborators = ["bg-secondary", "bg-accent", "bg-primary-light"];

interface DashboardFrameProps {
  className?: string;
  lang: Locale;
}

export function DashboardFrame({ className, lang }: DashboardFrameProps) {
  const isAr = lang === "ar";
  const recentOrders = isAr
    ? [
        { name: "سارة ناصر", amount: "AED 12,300" },
        { name: "عمر فاروق", amount: "AED 8,940" },
        { name: "ليلى حسن", amount: "AED 21,050" },
      ]
    : [
        { name: "Sara Nasser", amount: "AED 12,300" },
        { name: "Omar Farouk", amount: "AED 8,940" },
        { name: "Layla Hassan", amount: "AED 21,050" },
      ];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] shadow-lift backdrop-blur-xl",
        "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent",
        className
      )}
      style={{ boxShadow: "0 30px 60px -20px rgba(3,10,20,0.55), 0 10px 24px -12px rgba(3,10,20,0.4)" }}
    >
      {/* browser / app chrome */}
      <div className="flex items-center gap-3 border-b border-white/8 bg-black/10 px-5 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div dir="ltr" className="flex items-center gap-1.5 rounded-full bg-white/6 px-3 py-1 text-[10px] text-white/40">
            <Lock className="h-2.5 w-2.5" />
            app.mateenex.com/dashboard
          </div>
        </div>
        <div className="flex -space-x-1.5 rtl:space-x-reverse" aria-hidden="true">
          {collaborators.map((c, i) => (
            <span key={i} className={cn("h-5 w-5 rounded-full border-2 border-primary-dark", c)} />
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-white/8 pb-4">
          <span className="text-sm font-semibold text-white">{isAr ? "نظرة عامة على التحليلات" : "Analytics Overview"}</span>
          <span className="flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 text-[11px] font-medium text-success">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
            {isAr ? "مباشر" : "Live"}
          </span>
        </div>

        <div className="flex gap-4 pt-5">
          <div className="flex w-11 shrink-0 flex-col items-center gap-3">
            {sidebarIcons.map((Icon, i) => (
              <div
                key={i}
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-xl",
                  i === 0 ? "bg-secondary text-white" : "text-white/35"
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
            ))}
          </div>

          <div className="grid min-w-0 flex-1 grid-cols-2 gap-3">
            <div className="col-span-2 rounded-2xl border border-white/5 bg-white/[0.03] p-4 sm:col-span-1">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-white/50">{isAr ? "إجمالي الإيرادات" : "Total Revenue"}</p>
                <span className="flex items-center gap-1 text-[11px] font-medium text-success">
                  <TrendingUp className="h-3 w-3" />
                  +12.4%
                </span>
              </div>
              <p className="mt-1.5 text-xl font-bold text-white">
                AED <CountUpOnView end={842200} duration={2.2} />
              </p>
              <div className="mt-2">
                <MiniLineChart points={[12, 18, 15, 24, 21, 30, 27, 34]} stroke="#0FA3A3" />
              </div>
            </div>

            <div className="col-span-2 rounded-2xl border border-white/5 bg-white/[0.03] p-4 sm:col-span-1">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-white/50">{isAr ? "المستخدمون النشطون" : "Active Users"}</p>
                <span className="flex items-center gap-1 text-[11px] font-medium text-success">
                  <TrendingUp className="h-3 w-3" />
                  +8.2%
                </span>
              </div>
              <p className="mt-1.5 text-xl font-bold text-white">
                <CountUpOnView end={24532} duration={2.2} />
              </p>
              <div className="mt-2">
                <MiniLineChart points={[14, 12, 20, 18, 26, 22, 30, 28]} stroke="#D9A441" />
              </div>
            </div>

            <div className="col-span-2 rounded-2xl border border-white/5 bg-white/[0.03] p-4 sm:col-span-1">
              <p className="text-xs font-medium text-white/50">{isAr ? "الطلبات الأخيرة" : "Recent Orders"}</p>
              <ul className="mt-3 space-y-2.5">
                {recentOrders.map((order) => (
                  <li key={order.name} className="flex items-center justify-between gap-3 text-xs">
                    <span className="min-w-0 flex-1 truncate text-white/70">{order.name}</span>
                    <span dir="ltr" className="shrink-0 font-medium text-white">{order.amount}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 flex flex-col items-center justify-center rounded-2xl border border-white/5 bg-white/[0.03] p-4 sm:col-span-1">
              <p className="self-start text-xs font-medium text-white/50">{isAr ? "المبيعات حسب الفئة" : "Sales by Category"}</p>
              <div className="mt-2">
                <MiniDonut value={72} delay={0.3} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
