import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Lightbulb, Compass, Users, Palette, MessageCircle, Zap } from "lucide-react";
import { Link } from "wouter";

export default function Branding() {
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
              <h2 className="text-3xl font-display font-bold text-foreground mb-6">Our Branding Process</h2>
              <ul className="space-y-4 text-lg text-muted-foreground">
                <li className="flex items-start gap-4">
                  <span className="text-primary font-bold mt-1">→</span>
                  <span>Discovery and stakeholder interviews</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-primary font-bold mt-1">→</span>
                  <span>Market and competitive analysis</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-primary font-bold mt-1">→</span>
                  <span>Brand strategy and positioning</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-primary font-bold mt-1">→</span>
                  <span>Visual and verbal identity design</span>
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
