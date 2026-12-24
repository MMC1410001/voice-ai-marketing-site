import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Calendar, Play } from "lucide-react";

const FloatingCTA = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-16 right-0 w-64 glass-card p-4 mb-2"
          >
            <h4 className="font-semibold text-foreground mb-3">Get Started</h4>
            <div className="space-y-2">
              <button className="w-full flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted text-sm text-foreground transition-colors">
                <Calendar className="w-4 h-4 text-primary" />
                Schedule a Demo
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted text-sm text-foreground transition-colors">
                <Play className="w-4 h-4 text-primary" />
                Watch Overview
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted text-sm text-foreground transition-colors">
                <MessageCircle className="w-4 h-4 text-primary" />
                Chat with Sales
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={isOpen ? {} : { boxShadow: ["0 0 20px hsl(187 100% 50% / 0.3)", "0 0 40px hsl(187 100% 50% / 0.5)", "0 0 20px hsl(187 100% 50% / 0.3)"] }}
        transition={{ boxShadow: { repeat: Infinity, duration: 2 } }}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-primary-foreground" />
        ) : (
          <MessageCircle className="w-6 h-6 text-primary-foreground" />
        )}
      </motion.button>
    </div>
  );
};

export default FloatingCTA;
