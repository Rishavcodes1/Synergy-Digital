import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Brush, Image, Layout, Type, Sparkles, Zap } from "lucide-react";
import { Link } from "wouter";
import { ProcessSteps } from "@/components/ProcessSteps";

export default function GraphicDesign() {
  const processSteps = [
    { number: 1, title: "Brief & Research", description: "Understanding your design needs and target audience. We research your industry and competitors for inspiration." },
    { number: 2, title: "Concept Exploration", description: "Creating multiple design directions and concepts. We explore different styles, layouts, and visual approaches." },
    { number: 3, title: "Design Development", description: "Refining the selected concept into a polished design. Incorporating your feedback and making adjustments as needed." },
    { number: 4, title: "Revisions & Feedback", description: "Presenting the design and gathering feedback. We make revisions to ensure the design exceeds expectations." },
    { number: 5, title: "Final Production", description: "Preparing files for production or digital use. Ensuring all elements are correctly set up for implementation." },
    { number: 6, title: "Delivery & Support", description: "Providing source files and various formats. Available for future updates or additional design projects." },
  ];
  const features = [
    { icon: Brush, title: "Brand Design", desc: "Complete visual identity systems from colors to typography." },
    { icon: Image, title: "Marketing Materials", desc: "Eye-catching designs for brochures, flyers, and advertisements." },
    { icon: Layout, title: "Web & UI Design", desc: "Beautiful interfaces and layouts that enhance user experience." },
    { icon: Type, title: "Typography", desc: "Elegant font selection and hierarchy for maximum impact." },
    { icon: Sparkles, title: "Illustration", desc: "Custom illustrations that bring your brand to life." },
    { icon: Zap, title: "Motion Graphics", desc: "Animated graphics and video intros for digital content." },
  ];

  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Graphic"
        highlight="Design"
        description="Creative graphic design services that elevate your brand and captivate your audience across all platforms."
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
                Great design tells your story. We create compelling visual content that engages, inspires, and converts your audience.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <ProcessSteps 
        title="Our Graphic Design Process" 
        steps={processSteps}
        image="https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2070&auto=format&fit=crop"
        imageAlt="Graphic design process"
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
          <h2 className="text-4xl font-display font-bold mb-6">Visual Excellence</h2>
          <p className="text-muted-foreground mb-10 text-lg">Let's create designs that make your brand unforgettable.</p>
          <Link href="/contact">
            <button className="px-10 py-4 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25">
              Discuss Your Design Needs
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
