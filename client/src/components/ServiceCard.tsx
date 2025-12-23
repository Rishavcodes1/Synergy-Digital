import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  delay?: number;
  isLarge?: boolean;
}

export function ServiceCard({ title, description, icon: Icon, delay = 0, isLarge = false }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="h-full"
    >
      <Card className={`h-full bg-card/50 border-border/50 hover:border-primary/50 hover:bg-card hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group ${isLarge ? "p-8 md:p-10" : ""}`}>
        <CardHeader className={isLarge ? "pb-6" : ""}>
          <div className={`rounded-lg bg-primary/10 flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300 ${isLarge ? "w-16 h-16" : "w-12 h-12"}`}>
            <Icon className={`text-primary ${isLarge ? "w-8 h-8" : "w-6 h-6"}`} />
          </div>
          <CardTitle className={`font-display ${isLarge ? "text-2xl md:text-3xl" : "text-xl"}`}>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className={`leading-relaxed ${isLarge ? "text-lg" : "text-base"}`}>
            {description}
          </CardDescription>
        </CardContent>
      </Card>
    </motion.div>
  );
}
