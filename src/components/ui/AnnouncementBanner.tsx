import { motion } from "framer-motion";
import { X, ArrowRight, Sparkles } from "lucide-react";
import { useState } from "react";

const AnnouncementBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -100, opacity: 0 }}
      className="relative bg-gradient-to-r from-primary to-accent text-white py-3 px-4 z-50"
    >
      <div className="container-custom flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium">
            🎉 New: Advanced Voice Analytics Dashboard - Get deeper insights into customer conversations
          </span>
          <ArrowRight className="w-4 h-4" />
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="p-1 hover:bg-white/20 rounded-full transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};

export default AnnouncementBanner;