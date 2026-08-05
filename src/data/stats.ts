import { Layers, Clock, Globe2, Award } from "lucide-react";
import type { StatItem } from "@/types";

export const stats: StatItem[] = [
  {
    icon: Layers,
    value: 50,
    suffix: "+",
    label: "Projects Delivered",
    description: "Across industries",
  },
  {
    icon: Clock,
    value: 6,
    suffix: "+",
    label: "Years Experience",
    description: "Building digital solutions",
  },
  {
    icon: Globe2,
    value: 4,
    suffix: "",
    label: "Countries Served",
    description: "UAE, KSA, Sudan, Global",
  },
  {
    icon: Award,
    value: 99,
    suffix: "%",
    label: "Client Satisfaction",
    description: "Long-term partnerships",
  },
];
