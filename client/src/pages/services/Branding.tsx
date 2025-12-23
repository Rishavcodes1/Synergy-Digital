import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Lightbulb, Compass, Users, Palette, MessageCircle, Zap } from "lucide-react";
import { Link } from "wouter";
import { ProcessSteps } from "@/components/ProcessSteps";

export default function Branding() {
  const processSteps = [
    { number: 1, title: "Discovery", description: "In-depth interviews and research to understand your business, values, and vision. Analyzing market positioning and competitors." },
    { number: 2, title: "Strategy", description: "Defining brand positioning, personality, and values. Creating messaging pillars and brand promise." },
    { number: 3, title: "Design", description: "Developing visual identity including logo, color palette, and typography. Creating consistent design language." },
    { number: 4, title: "Voice & Messaging", description: "Establishing brand voice, tone, and messaging guidelines. Creating brand stories and taglines." },
    { number: 5, title: "Application", description: "Applying brand to all touchpoints. Business cards, websites, packaging, and marketing materials." },
    { number: 6, title: "Guidelines & Launch", description: "Creating comprehensive brand guidelines. Supporting successful brand launch across all channels." },
  ];
  const features = [
    { icon: Lightbulb, title: "Brand Strategy", desc: "Define your brand positioning, values, and unique market value." },
    { icon: Compass, title: "Brand Identity", desc: "Create consistent visual and verbal identity across touchpoints." },
    { icon: Users, title: "Audience Research", desc: "Deep understanding of your target audience and competitors." },
    { icon: Palette, title: "Visual Design", desc: "Cohesive color palettes, typography, and design systems." },
    { icon: MessageCircle, title: "Brand Voice", desc: "Develop tone, messaging, and communication guidelines." },
    { icon: Zap, title: "Brand Guidelines", desc: "Complete documentation for consistent brand implementation." },
  ];

  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Brand"
        highlight="Strategy"
        description="Comprehensive branding services that establish your unique market position and build lasting customer loyalty."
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
                Your brand is more than a logo. We develop strategic, comprehensive brands that resonate with your audience and drive business growth.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <ProcessSteps 
        title="Our Branding Process" 
        steps={processSteps}
        image="https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2070&auto=format&fit=crop"
        imageAlt="Branding process"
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
          <h2 className="text-4xl font-display font-bold mb-6">Build a Brand That Lasts</h2>
          <p className="text-muted-foreground mb-10 text-lg">Create a powerful brand identity that stands out and builds customer loyalty.</p>
          <Link href="/contact">
            <button className="px-10 py-4 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25">
              Begin Your Brand Journey
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
