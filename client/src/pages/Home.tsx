import { motion } from "framer-motion";
import { ArrowRight, Code, Database, Palette, Video, Share2, Cloud } from "lucide-react";
import { Link } from "wouter";
import { ServiceCard } from "@/components/ServiceCard";
import { ProjectCard } from "@/components/ProjectCard";

export default function Home() {
  const services = [
    { icon: Code, title: "Web Development", desc: "Custom websites and applications built with modern frameworks.", size: "large" },
    { icon: Database, title: "CRM & ERP", desc: "Integrated systems to streamline your business operations.", size: "small" },
    { icon: Palette, title: "Brand Design", desc: "Memorable logos and visual identities that stand out.", size: "small" },
    { icon: Video, title: "Video Editing", desc: "Compelling video content that tells your brand's story.", size: "small" },
    { icon: Share2, title: "Digital Marketing", desc: "SEO and social media strategies to grow your audience.", size: "small" },
    { icon: Cloud, title: "Cloud Solutions", desc: "Secure migration and hosting for scalable infrastructure.", size: "large" },
  ];

  return (
    <div className="min-h-screen">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-[0.03]" />
        <div className="absolute top-0 right-0 w-2/3 h-2/3 bg-primary/10 blur-[150px] rounded-full -z-10" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-blue-600/10 blur-[120px] rounded-full -z-10" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Accepting New Clients
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.9] tracking-tighter mb-8"
            >
              Digital solutions <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50">
                for the future.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed"
            >
              We are a full-service agency transforming ideas into digital reality. 
              From stunning websites to robust CRM systems, we build what's next.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/contact">
                <button className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-bold text-lg hover:bg-primary/90 hover:shadow-[0_0_30px_-10px_hsl(var(--primary))] transition-all flex items-center justify-center gap-2 group">
                  Start a Project
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link href="/portfolio">
                <button className="px-8 py-4 rounded-xl bg-secondary/50 backdrop-blur-sm text-foreground font-bold text-lg border border-white/10 hover:bg-secondary/80 transition-all">
                  View Our Work
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 gap-4 md:gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
                Everything you need to <br /><span className="text-primary">scale your business</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                Comprehensive digital services tailored to your goals. We handle the tech so you can focus on growth.
              </p>
            </div>
            <Link href="/services">
              <button className="flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors group">
                All Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-max">
            {services.map((s, i) => (
              <div 
                key={i} 
                className={s.size === "large" ? "sm:col-span-2 lg:row-span-1" : ""}
              >
                <ServiceCard 
                  title={s.title} 
                  description={s.desc} 
                  icon={s.icon} 
                  delay={i * 0.1}
                  isLarge={s.size === "large"}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="py-24 bg-card/30 border-y border-border/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-16 text-center">
            Featured Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Unsplash abstract tech images */}
            <ProjectCard 
              title="FinTech Dashboard" 
              category="Web App & CRM"
              image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
              index={0}
            />
            <ProjectCard 
              title="Modern Architecture" 
              category="Branding & Web"
              image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
              index={1}
            />
            <ProjectCard 
              title="EcoStream Platform" 
              category="Cloud & Mobile"
              image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
              index={2}
            />
            <ProjectCard 
              title="Neon Fashion" 
              category="E-commerce & SEO"
              image="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop"
              index={3}
            />
          </div>

          <div className="mt-12 text-center">
            <Link href="/portfolio">
              <button className="px-8 py-3 rounded-full border border-border bg-background hover:bg-card transition-all font-medium">
                View All Case Studies
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full" />
        
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Ready to start your <br /> digital transformation?
          </h2>
          <p className="text-xl text-muted-foreground mb-10">
            Let's discuss how we can help your business grow through design, technology, and strategy.
          </p>
          <Link href="/contact">
            <button className="px-10 py-5 rounded-xl bg-primary text-primary-foreground font-bold text-xl hover:bg-primary/90 hover:scale-105 transition-all shadow-lg shadow-primary/25">
              Let's Talk
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
