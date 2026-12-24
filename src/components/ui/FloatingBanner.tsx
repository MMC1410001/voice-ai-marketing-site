import { motion } from "framer-motion";
import { Gift, X } from "lucide-react";
import { useState } from "react";

const FloatingBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 300, opacity: 0 }}
      transition={{ delay: 2, duration: 0.5 }}
      className="fixed bottom-6 right-6 z-50 max-w-sm"
    >
      <div className="glass-card p-4 border-primary/20">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Gift className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-foreground text-sm mb-1">
              Limited Time Offer
            </h4>
            <p className="text-muted-foreground text-xs mb-3">
              Get 30% off your first 3 months of Acmevoice Pro
            </p>
            <button className="btn-primary text-xs py-2 px-4">
              Claim Offer
            </button>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="p-1 hover:bg-muted rounded-full transition-colors"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default FloatingBanner;