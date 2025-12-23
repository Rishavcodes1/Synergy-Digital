import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Search, TrendingUp, FileText, Link as LinkIcon, Zap, BarChart } from "lucide-react";
import { Link } from "wouter";
import { ProcessSteps } from "@/components/ProcessSteps";

export default function SEOOptimization() {
  const processSteps = [
    { number: 1, title: "Audit & Analysis", description: "Comprehensive SEO audit of your website. Identifying technical issues, content gaps, and ranking opportunities." },
    { number: 2, title: "Keyword Research", description: "Finding high-value keywords for your business. Understanding search intent and competitor strategies." },
    { number: 3, title: "On-Page Optimization", description: "Optimizing titles, meta descriptions, and content. Improving site structure and internal linking." },
    { number: 4, title: "Technical SEO", description: "Fixing crawl issues and improving site speed. Implementing schema markup and mobile optimization." },
    { number: 5, title: "Content Strategy", description: "Creating SEO-friendly content that ranks and converts. Blog posts, guides, and targeted landing pages." },
    { number: 6, title: "Link Building & Monitoring", description: "Building quality backlinks from authoritative sites. Monthly reports tracking rankings and improvements." },
  ];
  const features = [
    { icon: Search, title: "Keyword Research", desc: "In-depth research to identify high-opportunity keywords for your business." },
    { icon: TrendingUp, title: "On-Page Optimization", desc: "Optimize titles, meta tags, content, and technical elements." },
    { icon: FileText, title: "Content Strategy", desc: "SEO-friendly content that ranks and converts visitors." },
    { icon: LinkIcon, title: "Link Building", desc: "Strategic backlinks from authoritative, relevant websites." },
    { icon: Zap, title: "Technical SEO", desc: "Fix crawl issues, improve site speed, and optimize structure." },
    { icon: BarChart, title: "Analytics & Reporting", desc: "Monthly reports showing progress and ROI from your SEO efforts." },
  ];

  return (
    <div className="min-h-screen">
      <PageHeader 
        title="SEO"
        highlight="Optimization"
        description="Comprehensive search engine optimization services to boost your online visibility and drive organic traffic to your website."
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
                Rank higher on Google and get more organic traffic. Our SEO strategies are data-driven and focused on sustainable growth.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <ProcessSteps 
        title="Our SEO Process" 
        steps={processSteps}
        image="https://images.unsplash.com/photo-1460925895917-adf4e86520c7?q=80&w=2070&auto=format&fit=crop"
        imageAlt="SEO optimization process"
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
          <h2 className="text-4xl font-display font-bold mb-6">Dominate Your Search Results</h2>
          <p className="text-muted-foreground mb-10 text-lg">Get found by your ideal customers through proven SEO strategies.</p>
          <Link href="/contact">
            <button className="px-10 py-4 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25">
              Get Your Free SEO Audit
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
