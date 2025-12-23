import { PageHeader } from "@/components/PageHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");

  const projects = [
    { title: "FinTech Dashboard", category: "Development", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" },
    { title: "Modern Architecture", category: "Design", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" },
    { title: "EcoStream Platform", category: "Development", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" },
    { title: "Neon Fashion", category: "Marketing", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop" },
    { title: "Crypto Exchange", category: "Development", image: "https://images.unsplash.com/photo-1621504450168-38c6814cc584?q=80&w=2070&auto=format&fit=crop" },
    { title: "Travel Brand Identity", category: "Design", image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop" },
  ];

  const categories = ["All", "Development", "Design", "Marketing"];

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Selected" 
        highlight="Works"
        description="A showcase of our best projects across web development, design, and digital strategy."
      />

      <section className="py-12 bg-background min-h-[50vh]">
        <div className="container mx-auto px-4">
          
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12 md:mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap",
                  filter === cat 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                    : "bg-card border border-border/50 text-muted-foreground hover:text-foreground hover:border-border"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, i) => (
              <ProjectCard 
                key={project.title}
                {...project}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
