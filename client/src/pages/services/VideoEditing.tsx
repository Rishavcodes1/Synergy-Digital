import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Film, Music, Zap, Sparkles, Target, Edit } from "lucide-react";
import { Link } from "wouter";
import { ProcessSteps } from "@/components/ProcessSteps";

export default function VideoEditing() {
  const processSteps = [
    { number: 1, title: "Content Review", description: "Reviewing your raw footage and project requirements. Understanding the story you want to tell and target audience." },
    { number: 2, title: "Editing & Assembly", description: "Organizing and cutting footage into a coherent narrative. Creating smooth transitions and pacing." },
    { number: 3, title: "Effects & Graphics", description: "Adding motion graphics, animations, and visual effects. Enhancing the video with text overlays and titles." },
    { number: 4, title: "Color & Sound", description: "Professional color grading for a cinematic look. Audio mixing and adding background music and sound effects." },
    { number: 5, title: "Review & Revisions", description: "Presenting the edit for your feedback. Making revisions until the video is exactly as you envision." },
    { number: 6, title: "Final Export", description: "Rendering in multiple formats for different platforms. Optimizing for web, social media, or broadcast." },
  ];
  const features = [
    { icon: Film, title: "Video Production", desc: "Professional editing of corporate videos, testimonials, and commercials." },
    { icon: Music, title: "Audio Design", desc: "Sound design, music selection, and mixing for perfect audio." },
    { icon: Zap, title: "Motion Graphics", desc: "Eye-catching animated text, transitions, and visual effects." },
    { icon: Sparkles, title: "Color Grading", desc: "Professional color correction and grading for cinematic look." },
    { icon: Target, title: "Content Strategy", desc: "Video content tailored for different platforms and audiences." },
    { icon: Edit, title: "Delivery Formats", desc: "Multiple file formats optimized for all platforms and devices." },
  ];

  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Video"
        highlight="Editing"
        description="Professional video editing and post-production services that transform raw footage into compelling visual stories."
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
                Video is the most engaging content format. We edit, enhance, and perfect your videos to maximize impact and engagement.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <ProcessSteps 
        title="Our Video Editing Process" 
        steps={processSteps}
        image="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop"
        imageAlt="Video editing process"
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
          <h2 className="text-4xl font-display font-bold mb-6">Tell Your Story with Video</h2>
          <p className="text-muted-foreground mb-10 text-lg">Transform your raw footage into a polished, professional video that captivates.</p>
          <Link href="/contact">
            <button className="px-10 py-4 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25">
              Submit Your Video
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
