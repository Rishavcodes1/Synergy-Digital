import { motion } from "framer-motion";

interface PageHeaderProps {
  title: string;
  description: string;
  highlight?: string;
}

export function PageHeader({ title, description, highlight }: PageHeaderProps) {
  return (
    <div className="pt-32 pb-16 md:pt-48 md:pb-24 container mx-auto px-4 text-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full -z-10" />
      
      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 tracking-tight"
      >
        {title} <span className="text-gradient">{highlight}</span>
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
        className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
      >
        {description}
      </motion.p>
    </div>
  );
}
