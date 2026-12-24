import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mic, MicOff, Volume2, Send, User, Globe, MapPin } from "lucide-react";
import { AcmevoiceBotIcon } from "@/components/ui/AcmevoiceBot";

interface LiveDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LiveDemoModal = ({ isOpen, onClose }: LiveDemoModalProps) => {
  const [activeScenario, setActiveScenario] = useState("sales");
  const [language, setLanguage] = useState("english");
  const [region, setRegion] = useState("uae");
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const scenarios = [
    { id: "sales", label: "Sales", emoji: "💼" },
    { id: "finance", label: "Finance", emoji: "🏦" },
    { id: "hotel", label: "Hotel", emoji: "🏨" },
    { id: "realestate", label: "Real Estate", emoji: "🏠" },
    { id: "ecommerce", label: "E-commerce", emoji: "🛍️" },
    { id: "insurance", label: "Insurance", emoji: "🛡️" },
  ];

  const languages = [
    { id: "english", label: "English" },
    { id: "arabic", label: "Arabic" },
    { id: "urdu", label: "Urdu" },
    { id: "farsi", label: "Farsi" },
    { id: "hindi", label: "Hindi" },
  ];

  const regions = [
    { id: "uae", label: "UAE" },
    { id: "saudi", label: "Saudi Arabia" },
    { id: "qatar", label: "Qatar" },
    { id: "kuwait", label: "Kuwait" },
    { id: "bahrain", label: "Bahrain" },
  ];

  const mockConversation = [
    {
      role: "ai",
      message: "Hello! Welcome to Acmevoice. I'm here to help you explore our platform. How can I assist you today?",
      timestamp: "10:32 AM",
      sentiment: "Positive"
    },
    {
      role: "user",
      message: "Hi, I'd like to learn more about your solutions for real estate companies.",
      timestamp: "10:32 AM"
    },
    {
      role: "ai",
      message: "Great question! Acmevoice helps real estate companies capture and qualify leads 24/7, schedule property viewings automatically, and provide instant property information in multiple languages. Would you like me to explain any of these features in detail?",
      timestamp: "10:33 AM",
      sentiment: "Helpful"
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="w-full max-w-4xl max-h-[90vh] overflow-hidden bg-white rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
              <div className="flex items-center gap-3">
                <AcmevoiceBotIcon speaking={isSpeaking} />
                <div>
                  <h3 className="font-semibold text-foreground">Try Acmevoice Live</h3>
                  <p className="text-xs text-muted-foreground">Interactive demo experience</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            <div className="grid md:grid-cols-[240px,1fr] divide-x divide-border">
              {/* Sidebar - Scenario Selector */}
              <div className="p-4 space-y-4 bg-muted/20">
                <div>
                  <label className="text-xs text-muted-foreground mb-2 block font-medium">
                    Select Scenario
                  </label>
                  <div className="space-y-1">
                    {scenarios.map((scenario) => (
                      <button
                        key={scenario.id}
                        onClick={() => setActiveScenario(scenario.id)}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${activeScenario === scenario.id
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "hover:bg-muted text-muted-foreground hover:text-foreground"
                          }`}
                      >
                        <span>{scenario.emoji}</span>
                        {scenario.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Language Selector */}
                <div>
                  <label className="text-xs text-muted-foreground mb-2 flex items-center gap-1 font-medium">
                    <Globe className="w-3 h-3" />
                    Language
                  </label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    {languages.map((lang) => (
                      <option key={lang.id} value={lang.id}>
                        {lang.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Region Selector */}
                <div>
                  <label className="text-xs text-muted-foreground mb-2 flex items-center gap-1 font-medium">
                    <MapPin className="w-3 h-3" />
                    Region
                  </label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    {regions.map((reg) => (
                      <option key={reg.id} value={reg.id}>
                        {reg.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Main Demo Area */}
              <div className="flex flex-col h-[500px]">
                {/* Conversation Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background">
                  {mockConversation.map((msg, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.2 }}
                      className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}
                    >
                      {msg.role === "ai" && (
                        <AcmevoiceBotIcon speaking={idx === mockConversation.length - 1 && isSpeaking} />
                      )}
                      <div className={`max-w-[80%] ${msg.role === "user" ? "order-first" : ""}`}>
                        <div
                          className={`p-3 rounded-2xl ${msg.role === "ai"
                            ? "bg-muted rounded-tl-sm"
                            : "bg-primary text-primary-foreground rounded-tr-sm"
                            }`}
                        >
                          <p className="text-sm">{msg.message}</p>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-muted-foreground">
                            {msg.timestamp}
                          </span>
                          {msg.sentiment && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-accent/20 text-accent-foreground font-medium">
                              {msg.sentiment}
                            </span>
                          )}
                        </div>
                      </div>
                      {msg.role === "user" && (
                        <div className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center flex-shrink-0">
                          <User className="w-4 h-4 text-background" />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-border bg-white">
                  <div className="flex items-center gap-3">
                    <motion.button
                      onClick={() => {
                        setIsListening(!isListening);
                        setIsSpeaking(!isListening);
                      }}
                      className={`p-3 rounded-full transition-all duration-200 ${isListening
                        ? "bg-destructive text-destructive-foreground"
                        : "bg-muted hover:bg-muted/80 text-muted-foreground"
                        }`}
                      whileTap={{ scale: 0.95 }}
                      animate={isListening ? {
                        boxShadow: ["0 0 0 0 rgba(239, 68, 68, 0.4)", "0 0 0 10px rgba(239, 68, 68, 0)", "0 0 0 0 rgba(239, 68, 68, 0.4)"]
                      } : {}}
                      transition={{ duration: 1.5, repeat: isListening ? Infinity : 0 }}
                    >
                      {isListening ? (
                        <MicOff className="w-5 h-5" />
                      ) : (
                        <Mic className="w-5 h-5" />
                      )}
                    </motion.button>
                    <div className="flex-1 relative">
                      <input
                        type="text"
                        placeholder="Type a message or click mic to speak..."
                        className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                      />
                      <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg hover:bg-background transition-colors">
                        <Send className="w-4 h-4 text-primary" />
                      </button>
                    </div>
                    <button className="p-3 rounded-full bg-muted hover:bg-muted/80 text-muted-foreground transition-colors">
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground text-center mt-3">
                    This is a demo. Voice input is simulated.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LiveDemoModal;
