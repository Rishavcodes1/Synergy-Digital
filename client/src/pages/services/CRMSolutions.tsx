import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Users, BarChart3, Zap, FileText, Bell, Link as LinkIcon } from "lucide-react";
import { Link } from "wouter";

export default function CRMSolutions() {
  const features = [
    { icon: Users, title: "Lead Management", desc: "Centralized database for managing leads, contacts, and customers." },
    { icon: BarChart3, title: "Sales Analytics", desc: "Real-time insights into your sales pipeline and performance." },
    { icon: Zap, title: "Workflow Automation", desc: "Automate routine tasks and streamline your sales process." },
    { icon: FileText, title: "Document Management", desc: "Organize and access important documents and communications." },
    { icon: Bell, title: "Activity Tracking", desc: "Monitor all customer interactions and engagement history." },
    { icon: LinkIcon, title: "Integration Ready", desc: "Connect with your existing tools and systems seamlessly." },
  ];

  return (
    <div className="min-h-screen">
      <PageHeader 
        title="CRM"
        highlight="Solutions"
        description="Powerful customer relationship management systems designed to streamline sales, improve customer satisfaction, and drive revenue growth."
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
                Build stronger customer relationships with our custom CRM solutions. Whether you're a startup or enterprise, we design systems that fit your unique business needs.
              </p>
              <h2 className="text-3xl font-display font-bold text-foreground mb-6">What We Build</h2>
              <ul className="space-y-4 text-lg text-muted-foreground">
                <li className="flex items-start gap-4">
                  <span className="text-primary font-bold mt-1">→</span>
                  <span>Custom CRM platforms tailored to your business</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-primary font-bold mt-1">→</span>
                  <span>Integration with your existing software stack</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-primary font-bold mt-1">→</span>
                  <span>Data migration and system setup</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-primary font-bold mt-1">→</span>
                  <span>Training and ongoing support</span>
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
          <h2 className="text-4xl font-display font-bold mb-6">Transform Your Sales Process</h2>
          <p className="text-muted-foreground mb-10 text-lg">Get a CRM system that actually works for your team. Let's build it together.</p>
          <Link href="/contact">
            <button className="px-10 py-4 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25">
              Schedule a Consultation
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
