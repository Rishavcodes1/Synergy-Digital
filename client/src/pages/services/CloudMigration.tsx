import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Cloud, Lock, TrendingUp, Zap, Shield, BarChart } from "lucide-react";
import { Link } from "wouter";
import { ProcessSteps } from "@/components/ProcessSteps";

export default function CloudMigration() {
  const processSteps = [
    { number: 1, title: "Assessment & Planning", description: "Evaluating your current infrastructure and requirements. Recommending the best cloud platform (AWS, Azure, Google Cloud)." },
    { number: 2, title: "Architecture Design", description: "Designing scalable, secure cloud infrastructure. Planning migration strategy to minimize disruption." },
    { number: 3, title: "Environment Setup", description: "Setting up cloud resources and configurations. Establishing security groups and access controls." },
    { number: 4, title: "Data Migration", description: "Securely transferring your data to the cloud. Validation and testing to ensure data integrity." },
    { number: 5, title: "Testing & Validation", description: "Comprehensive testing of all applications and systems. Performance verification and security audits." },
    { number: 6, title: "Go-Live & Support", description: "Seamless cutover to cloud infrastructure. Ongoing monitoring, optimization, and technical support." },
  ];
  const features = [
    { icon: Cloud, title: "Cloud Assessment", desc: "Evaluate your infrastructure and plan optimal cloud solution." },
    { icon: Lock, title: "Secure Migration", desc: "Zero-downtime migration with data integrity and security." },
    { icon: TrendingUp, title: "Scalability", desc: "Infrastructure that grows with your business needs." },
    { icon: Zap, title: "Performance Optimization", desc: "Faster load times and improved application performance." },
    { icon: Shield, title: "Security & Compliance", desc: "Enterprise-grade security and regulatory compliance." },
    { icon: BarChart, title: "Cost Optimization", desc: "Reduce infrastructure costs while improving reliability." },
  ];

  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Cloud Migration &"
        highlight="Hosting"
        description="Strategic cloud migration and hosting services that improve reliability, scalability, and reduce infrastructure costs."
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
                Move to the cloud with confidence. We handle the technical complexity so you can focus on your business.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <ProcessSteps 
        title="Our Cloud Migration Process" 
        steps={processSteps}
        image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
        imageAlt="Cloud migration process"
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
          <h2 className="text-4xl font-display font-bold mb-6">Ready for the Cloud?</h2>
          <p className="text-muted-foreground mb-10 text-lg">Migrate safely and securely to a scalable cloud infrastructure.</p>
          <Link href="/contact">
            <button className="px-10 py-4 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25">
              Schedule Migration Consultation
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
