import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Palette, Sparkles, Target, Layers, Zap, Eye } from "lucide-react";
import { Link } from "wouter";
import { ProcessSteps } from "@/components/ProcessSteps";

export default function LogoDesign() {
  const processSteps = [
    { number: 1, title: "Brand Discovery", description: "We learn about your business, vision, and target audience. Understanding your story helps us create meaningful designs." },
    { number: 2, title: "Concept Development", description: "Our designers create multiple unique logo concepts. Each concept explores different visual directions and styles." },
    { number: 3, title: "Refinement & Feedback", description: "We present concepts and gather your feedback. We refine the most promising direction based on your input." },
    { number: 4, title: "Final Design", description: "Polishing the chosen concept into a perfect logo. We ensure it works at any size and in any context." },
    { number: 5, title: "Brand Guidelines", description: "Creating comprehensive guidelines for logo usage. Documentation ensures consistent application across all platforms." },
    { number: 6, title: "Delivery & Support", description: "Providing all file formats needed. We're available for future revisions or additional branding work." },
  ];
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
            </motion.div>
          </div>
        </div>
      </section>

      <ProcessSteps 
        title="Our Logo Design Process" 
        steps={processSteps}
        image="https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2070&auto=format&fit=crop"
        imageAlt="Logo design process"
      />

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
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
