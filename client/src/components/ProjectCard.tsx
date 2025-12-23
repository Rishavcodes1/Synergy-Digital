import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
  index?: number;
}

export function ProjectCard({ title, category, image, index = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-[4/3]"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent z-10 opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
      
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
      />
      
      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 z-20 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <span className="text-primary text-xs md:text-sm font-medium mb-1 md:mb-2 block tracking-wider uppercase">
          {category}
        </span>
        <div className="flex items-end justify-between gap-2">
          <h3 className="text-lg md:text-2xl font-display font-bold text-white leading-tight">
            {title}
          </h3>
          <div className="p-2 rounded-full bg-white/10 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            <ArrowUpRight className="w-5 h-5" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
