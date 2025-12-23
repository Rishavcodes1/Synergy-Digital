import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Code, Smartphone, Zap, Shield, Globe, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { ProcessSteps } from "@/components/ProcessSteps";

export default function WebDevelopment() {
  const processSteps = [
    { number: 1, title: "Discovery & Planning", description: "We analyze your goals, target audience, and technical requirements. Our team creates a comprehensive roadmap for your project success." },
    { number: 2, title: "Design & Prototyping", description: "Wireframes and interactive prototypes bring your vision to life. We focus on user experience and ensure your approval before development begins." },
    { number: 3, title: "Development", description: "Clean, scalable code built with modern frameworks. We follow best practices and industry standards for long-term maintainability." },
    { number: 4, title: "Testing & QA", description: "Rigorous testing across browsers, devices, and scenarios. We ensure zero bugs and optimal performance before launch." },
    { number: 5, title: "Deployment", description: "Seamless deployment to your chosen hosting platform. We handle all technical setup and ensure zero downtime during launch." },
    { number: 6, title: "Support & Maintenance", description: "Ongoing monitoring, updates, and technical support. We keep your site secure, fast, and running smoothly." },
  ];

  const features = [
    { icon: Code, title: "Custom Development", desc: "Tailored solutions built with React, Next.js, and modern frameworks." },
    { icon: Smartphone, title: "Responsive Design", desc: "Seamless experience across all devices and screen sizes." },
    { icon: Zap, title: "High Performance", desc: "Optimized code and assets for lightning-fast loading times." },
    { icon: Shield, title: "Secure & Scalable", desc: "Enterprise-grade security and infrastructure that grows with you." },
    { icon: Globe, title: "SEO Optimized", desc: "Built-in SEO best practices for maximum online visibility." },
    { icon: ArrowRight, title: "Ongoing Support", desc: "Continuous maintenance, updates, and technical support." },
  ];

  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Web"
        highlight="Development"
        description="Custom websites and web applications built with cutting-edge technology and modern best practices."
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
                We create stunning, high-performing web applications that drive business results. From concept to launch, we handle every aspect of your digital presence.
              </p>
            </motion.div>
          </div>

        </div>
      </section>

      <ProcessSteps 
        title="Our Development Process" 
        steps={processSteps}
        image="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop"
        imageAlt="Web development process"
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
          <h2 className="text-4xl font-display font-bold mb-6">Ready to Build Something Great?</h2>
          <p className="text-muted-foreground mb-10 text-lg">Let's discuss your project and create a web solution that exceeds expectations.</p>
          <Link href="/contact">
            <button className="px-10 py-4 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25">
              Start Your Project
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
