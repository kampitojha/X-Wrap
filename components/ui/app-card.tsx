import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface AppCardProps extends React.HTMLAttributes<HTMLDivElement> {
  delay?: number;
}

export function AppCard({ className, children, delay = 0, ...props }: AppCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
    >
      <Card
        className={cn(
          "glass border-2 border-white/20 rounded-3xl p-8 backdrop-blur-xl",
          "hover:border-white/30 transition-all duration-300",
          className
        )}
        {...props}
      >
        {children}
      </Card>
    </motion.div>
  );
}

