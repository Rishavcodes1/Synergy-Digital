import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Palette, Sparkles, Target, Layers, Zap, Eye } from "lucide-react";
import { Link } from "wouter";

export default function LogoDesign() {
  const features = [
    { icon: Palette, title: "Creative Design", desc: "Original, memorable designs that capture your brand identity." },
    { icon: Sparkles, title: "Multiple Concepts", desc: "Several design directions to explore and choose from." },
    { icon: Target, title: "Strategic Approach", desc: "Designs that align with your market positioning and audience." },
    { icon: Layers, title: "Versatile Formats", desc: "Logos optimized for web, print, and all applications." },
    { icon: Zap, title: "Modern & Timeless", desc: "Contemporary designs that won't become dated quickly." },
    { icon: Eye, title: "Brand Guidelines", desc: "Complete documentation for consistent brand usage." },
  ];

  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Logo"
        highlight="Design"
        description="Professional logo design that creates a strong, memorable first impression and establishes your brand identity."
      />

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Your logo is the face of your brand. We create distinctive, professional logos that make an impact and stand out in your industry.
              </p>
              <h2 className="text-3xl font-display font-bold text-foreground mb-6">Our Process</h2>
              <ul className="space-y-4 text-lg text-muted-foreground">
                <li className="flex items-start gap-4">
                  <span className="text-primary font-bold mt-1">→</span>
                  <span>Discovery and brand research</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-primary font-bold mt-1">→</span>
                  <span>Concept sketching and ideation</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-primary font-bold mt-1">→</span>
                  <span>Digital design and refinement</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-primary font-bold mt-1">→</span>
                  <span>Brand guidelines and delivery</span>
                </li>
              </ul>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-xl border border-border/50 bg-card/50 hover:bg-card hover:border-primary/50 transition-all"
              >
                <feature.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-display font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-card border-y border-border/50">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="text-4xl font-display font-bold mb-6">Make Your Mark</h2>
          <p className="text-muted-foreground mb-10 text-lg">Create a logo that tells your brand story and resonates with your audience.</p>
          <Link href="/contact">
            <button className="px-10 py-4 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25">
              Start Your Logo Project
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
