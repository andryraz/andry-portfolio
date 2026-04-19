import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

const projects = [
  {
    title: "PocketFlow",
    description:
      "Take control of your finances. PocketFlow is a mobile app that tracks expenses, manages budgets, and gives you a clear picture of your money — anytime, anywhere.",
    tags: ["React Native", "TypeScript", "express.js"],
    link: "#",
    github: "https://github.com/andryraz/PocketFlow",
    accent: "from-teal-500/20 to-cyan-400/5",
    number: "01",
  },
  {
    title: "Tapakila",
    description:
      "Book it, manage it, sell it. Tapakila is a full-featured event ticketing platform — from event creation to seat management and ticket sales, all in one place.",
    tags: ["Next.js", "Prisma", "Express.js"],
    link: "#",
    github: "https://github.com/andryraz/Tapakila-repository", 
    accent: "from-emerald-500/20 to-teal-400/5",
    number: "02",
  },
  {
    title: "Spring Restaurant",
    description:
      "The backbone of a restaurant, digitized. A centralized REST API handling dishes, orders, ingredient stock, and multi-restaurant management with a single unified gateway.",
    tags: ["java", "Spring Boot"],
    link: "#",
    github: "https://github.com/andryraz/Spring-Restaurant",
    accent: "from-sky-500/20 to-blue-400/5",
    number: "03",
  },
  {
    title: "Eductech",
    description:
      "A complete school management system — students, teachers, classes, and schedules, all organized in one streamlined platform built for modern educational institutions.",
    tags: ["JavaScript", "PHP", "MySQL"],
    link: "#",
    github: "https://github.com/andryraz/eductech",
    accent: "from-violet-500/20 to-purple-400/5",
    number: "04",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
           A selection of my recent work — web applications, mobile apps,
          and innovative tools that solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group relative glass rounded-2xl overflow-hidden animate-fade-in border border-border/50 hover:border-primary/40 transition-all duration-500"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Gradient top accent */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              {/* Large faded number */}
              <div className="absolute top-4 right-6 text-7xl font-black text-foreground/[0.04] select-none group-hover:text-primary/10 transition-colors duration-500 leading-none">
                {project.number}
              </div>

              {/* Subtle inner glow on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

              <div className="relative p-7 flex flex-col h-full min-h-[240px]">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors duration-300 max-w-[75%] leading-snug">
                    {project.title}
                  </h3>
                  {/* Action buttons */}
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                    <a
                      href={project.github}
                      className="p-2 rounded-full bg-surface hover:bg-primary/20 hover:text-primary transition-all"
                      aria-label="GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={project.link}
                      className="p-2 rounded-full bg-surface hover:bg-primary/20 hover:text-primary transition-all"
                      aria-label="Live demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-5">
                  {project.description}
                </p>

                {/* Footer: tags + arrow */}
                <div className="flex items-end justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="px-3 py-1 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground group-hover:border-primary/30 group-hover:text-foreground/70 transition-all duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground/30 group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 flex-shrink-0" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
       // Après
      <div className="text-center mt-12 animate-fade-in animation-delay-500">
        <a href="https://github.com/andryraz" target="_blank" rel="noopener noreferrer">
          <AnimatedBorderButton>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </a>
      </div>
      </div>
    </section>
  );
};
