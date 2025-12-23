import { PageHeader } from "@/components/PageHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { 
  Code2, Database, Layout, Video, LineChart, 
  Palette, Smartphone, Cloud, PenTool, Share2
} from "lucide-react";

export default function Services() {
  const allServices = [
    { icon: Code2, title: "Web Development", desc: "Custom React & Next.js applications, responsive websites, and progressive web apps." },
    { icon: Database, title: "CRM Solutions", desc: "Tailored Customer Relationship Management systems to manage leads and customer data." },
    { icon: Layout, title: "ERP Integration", desc: "Enterprise Resource Planning development to unify your business processes." },
    { icon: PenTool, title: "Logo Design", desc: "Professional visual identity creation that captures your brand essence." },
    { icon: Palette, title: "Graphic Design", desc: "Marketing materials, UI/UX design, and visual assets for all platforms." },
    { icon: Video, title: "Video Editing", desc: "High-quality post-production, motion graphics, and promotional video content." },
    { icon: LineChart, title: "SEO Optimization", desc: "Search Engine Optimization strategies to improve visibility and organic traffic." },
    { icon: Smartphone, title: "Branding", desc: "Comprehensive brand strategy, voice, tone, and market positioning." },
    { icon: Share2, title: "Social Media", desc: "Content creation, scheduling, and community management across all social channels." },
    { icon: Cloud, title: "Cloud Migration", desc: "Securely moving your infrastructure to AWS, Azure, or Google Cloud." },
  ];

  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Our" 
        highlight="Expertise"
        description="A comprehensive suite of digital services designed to elevate your brand and streamline your operations."
      />

      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
            {allServices.map((service, i) => (
              <ServiceCard 
                key={i} 
                {...service} 
                delay={i * 0.05}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-card border-y border-border/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Need something specific?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-10">
            We understand that every business is unique. Contact us to discuss a custom solution tailored to your exact requirements.
          </p>
          <a href="/contact">
            <button className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all">
              Request Custom Quote
            </button>
          </a>
        </div>
      </section>
    </div>
  );
}
