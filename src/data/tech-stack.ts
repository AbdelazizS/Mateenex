import {
  SiNextdotjs,
  SiReact,
  SiNodedotjs,
  SiLaravel,
  SiFlutter,
  SiPostgresql,
  SiRedis,
  SiDocker,
} from "react-icons/si";
import { TbBrandAws, TbBrandAzure } from "react-icons/tb";
import type { TechItem } from "@/types";

export const techStack: TechItem[] = [
  { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
  { name: "Flutter", icon: SiFlutter, color: "#02569B" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Redis", icon: SiRedis, color: "#DC382D" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "AWS", icon: TbBrandAws, color: "#FF9900" },
  { name: "Azure", icon: TbBrandAzure, color: "#0078D4" },
];
