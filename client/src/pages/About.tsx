import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const stats = [
    { label: "Years Experience", value: "10+" },
    { label: "Projects Completed", value: "500+" },
    { label: "Team Members", value: "25+" },
    { label: "Client Satisfaction", value: "99%" },
  ];

  return (
    <div className="min-h-screen">
      <PageHeader 
        title="We build digital" 
        highlight="excellence"
        description="Nexus Agency is a collective of designers, developers, and strategists dedicated to pushing the boundaries of what's possible on the web."
      />

      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-4 md:mb-6">
                Our Mission
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  We believe that technology should serve people, not the other way around. Our mission is to create digital experiences that are intuitive, accessible, and impactful.
                </p>
                <p>
                  Founded in 2014, we've evolved from a small design studio into a full-service digital agency capable of handling complex enterprise challenges while maintaining the agility of a startup.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {["Client-Centric Approach", "Data-Driven Strategy", "Cutting-Edge Tech Stack", "Transparent Communication"].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary w-5 h-5 flex-shrink-0" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square rounded-xl md:rounded-2xl overflow-hidden relative z-10">
                {/* Unsplash image: Office team meeting */}
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" 
                  alt="Our Team" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden md:block absolute -bottom-8 -left-8 w-2/3 h-2/3 bg-primary/10 -z-0 rounded-2xl border border-primary/20" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-colors"
              >
                <div className="text-4xl md:text-5xl font-display font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
