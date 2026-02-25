import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CyberCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const CyberCard = ({ children, className = "", delay = 0 }: CyberCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4 }}
      className={`glow-border rounded-lg bg-card p-6 transition-all duration-300 hover:glow-primary ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default CyberCard;
