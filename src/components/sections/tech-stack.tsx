import { Code } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { techStack } from "@/data/tech-stack";

export function TechStack() {
  return (
    <section className="section-py bg-light">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal className="text-center">
          <Badge variant="light" className="mx-auto">
            Technology Stack
          </Badge>
        </Reveal>

        <StaggerGroup
          className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3"
          stagger={0.05}
        >
          {techStack.map((tech) => (
            <StaggerItem key={tech.name}>
              <div className="group flex items-center gap-2.5 rounded-full border border-primary/8 bg-white px-5 py-3 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-secondary/25 hover:shadow-card">
                <Code className="h-4 w-4 text-secondary transition-transform duration-300 group-hover:rotate-6" />
                <span className="text-sm font-medium text-primary">{tech.name}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
