import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Share2, TrendingUp, MessageSquare, Calendar, BarChart3, Users } from "lucide-react";
import { Link } from "wouter";
import { ProcessSteps } from "@/components/ProcessSteps";

export default function SocialMediaManagement() {
  const processSteps = [
    { number: 1, title: "Strategy Development", description: "Analyzing your target audience and competitors. Creating a comprehensive social media strategy aligned with your goals." },
    { number: 2, title: "Account Setup", description: "Optimizing your social profiles. Creating consistent branding across all platforms." },
    { number: 3, title: "Content Creation", description: "Developing engaging content calendar and creative assets. Producing photos, videos, and graphics." },
    { number: 4, title: "Scheduling & Posting", description: "Strategic posting schedule for maximum reach. Using social scheduling tools for consistency." },
    { number: 5, title: "Engagement & Community", description: "Responding to comments and messages promptly. Building relationships with your audience." },
    { number: 6, title: "Analytics & Optimization", description: "Tracking performance metrics and engagement. Monthly reports and strategy adjustments based on data." },
  ];
  const features = [
    { icon: Share2, title: "Content Creation", desc: "Engaging, branded content tailored for each social platform." },
    { icon: TrendingUp, title: "Growth Strategy", desc: "Strategic planning to grow followers and increase engagement." },
    { icon: MessageSquare, title: "Community Management", desc: "Build relationships through active community engagement." },
    { icon: Calendar, title: "Social Scheduling", desc: "Strategic posting schedules for maximum reach and engagement." },
    { icon: BarChart3, title: "Analytics & Reporting", desc: "Track metrics, performance, and ROI on social media efforts." },
    { icon: Users, title: "Influencer Partnerships", desc: "Connect with relevant influencers to expand your reach." },
  ];

  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Social Media"
        highlight="Management"
        description="Strategic social media management services that build your brand presence and engage your audience across all platforms."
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
                Social media is where your customers are. We help you build authentic connections and grow your community strategically.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <ProcessSteps 
        title="Our Social Media Process" 
        steps={processSteps}
        image="https://images.unsplash.com/photo-1611532736579-6b16e2b50449?q=80&w=2070&auto=format&fit=crop"
        imageAlt="Social media management process"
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
          <h2 className="text-4xl font-display font-bold mb-6">Grow Your Social Presence</h2>
          <p className="text-muted-foreground mb-10 text-lg">Build a thriving community and turn followers into loyal customers.</p>
          <Link href="/contact">
            <button className="px-10 py-4 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25">
              Let's Grow Together
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
