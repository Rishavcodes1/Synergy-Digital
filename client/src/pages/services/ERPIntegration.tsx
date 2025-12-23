import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Boxes, TrendingUp, Lock, GitBranch, Cpu, CheckCircle } from "lucide-react";
import { Link } from "wouter";
import { ProcessSteps } from "@/components/ProcessSteps";

export default function ERPIntegration() {
  const processSteps = [
    { number: 1, title: "Requirements Assessment", description: "We evaluate your current processes and identify gaps. Understanding your business model ensures the perfect ERP fit." },
    { number: 2, title: "System Selection & Design", description: "Recommending the best ERP solution for your needs. We design customizations and integrations with your existing systems." },
    { number: 3, title: "Configuration & Development", description: "Setting up the ERP system and building custom modules. We ensure all business rules and workflows are properly configured." },
    { number: 4, title: "Testing & Validation", description: "Comprehensive testing of all features and integrations. Quality assurance ensures the system meets all requirements." },
    { number: 5, title: "Migration & Go-Live", description: "Careful data migration from legacy systems. We plan a smooth transition with minimal business disruption." },
    { number: 6, title: "Post-Implementation Support", description: "Ongoing monitoring and optimization. We help your team adapt and maximize the value of your ERP system." },
  ];
  const features = [
    { icon: Boxes, title: "System Integration", desc: "Seamlessly connect all your business processes in one platform." },
    { icon: TrendingUp, title: "Process Optimization", desc: "Streamline operations and eliminate inefficiencies across departments." },
    { icon: Lock, title: "Data Security", desc: "Enterprise-grade security and compliance for sensitive business data." },
    { icon: GitBranch, title: "Custom Workflows", desc: "Design workflows that match your unique business requirements." },
    { icon: Cpu, title: "Real-time Analytics", desc: "Make data-driven decisions with comprehensive business intelligence." },
    { icon: CheckCircle, title: "Implementation Support", desc: "Full support throughout migration and post-implementation." },
  ];

  return (
    <div className="min-h-screen">
      <PageHeader 
        title="ERP"
        highlight="Integration"
        description="Enterprise Resource Planning solutions that unify your entire business operations into a single, efficient system."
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
                Integrate your entire business operations with a modern ERP system. From finance and HR to supply chain and manufacturing, we build solutions that drive efficiency.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <ProcessSteps 
        title="Our ERP Implementation Process" 
        steps={processSteps}
        image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
        imageAlt="ERP implementation process"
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
          <h2 className="text-4xl font-display font-bold mb-6">Unify Your Operations</h2>
          <p className="text-muted-foreground mb-10 text-lg">Transform your business with an ERP system built for growth and efficiency.</p>
          <Link href="/contact">
            <button className="px-10 py-4 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25">
              Get Started Today
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
