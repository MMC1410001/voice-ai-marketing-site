import { motion } from "framer-motion";

interface AcmevoiceBotProps {
  size?: "sm" | "md" | "lg" | "xl" | "hero";
  state?: "idle" | "listening" | "speaking";
  showWaveform?: boolean;
  className?: string;
}

const sizeMap = {
  sm: { container: 40, bar: 2 },
  md: { container: 64, bar: 3 },
  lg: { container: 96, bar: 4 },
  xl: { container: 128, bar: 5 },
  hero: { container: 200, bar: 6 },
};

// Waveform visualization
const WaveformBars = ({ size, isActive }: { size: number; isActive: boolean }) => {
  const heights = [0.4, 0.7, 1, 0.8, 0.5, 0.9, 0.6];
  
  return (
    <div className="flex items-center justify-center gap-0.5" style={{ height: size * 0.3 }}>
      {heights.map((height, i) => (
        <motion.div
          key={i}
          className="bg-primary/60 rounded-full"
          style={{ width: size / 25 }}
          initial={{ height: size * 0.08 }}
          animate={isActive ? {
            height: [size * 0.08, size * 0.3 * height, size * 0.08],
          } : { height: size * 0.08 }}
          transition={{
            duration: 1.2,
            repeat: isActive ? Infinity : 0,
            delay: i * 0.1,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export const AcmevoiceBot = ({
  size = "md",
  state = "idle",
  className = "",
}: AcmevoiceBotProps) => {
  const dimensions = sizeMap[size];
  const isActive = state === "listening" || state === "speaking";

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      <motion.div
        className="relative"
        style={{ width: dimensions.container, height: dimensions.container }}
        animate={state === "idle" ? { y: [0, -8, 0] } : {}}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Outer glow ring */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            border: "1px solid hsl(166 72% 45% / 0.2)",
            boxShadow: "0 0 40px hsl(166 72% 45% / 0.1)",
          }}
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Speaking ripples */}
        {state === "speaking" && (
          <>
            {[0, 0.6, 1.2].map((delay) => (
              <motion.div
                key={delay}
                className="absolute inset-0 rounded-full border border-primary/20"
                initial={{ scale: 1, opacity: 0.4 }}
                animate={{ scale: [1, 1.4, 1.8], opacity: [0.4, 0.2, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay, ease: "easeOut" }}
              />
            ))}
          </>
        )}

        {/* Core orb */}
        <motion.div
          className="absolute inset-4 rounded-full bg-gradient-to-br from-primary/15 to-primary/5 backdrop-blur-sm border border-primary/20"
          animate={isActive ? { scale: [1, 1.02, 1] } : {}}
          transition={{ duration: 0.8, repeat: isActive ? Infinity : 0, ease: "easeInOut" }}
        >
          <WaveformBars size={dimensions.container * 0.8} isActive={isActive} />
        </motion.div>

        {/* Center highlight */}
        <div
          className="absolute rounded-full bg-gradient-to-br from-primary/20 to-transparent"
          style={{
            top: "20%",
            left: "20%",
            width: "25%",
            height: "15%",
          }}
        />
      </motion.div>
    </div>
  );
};

// Mini bot for buttons and inline use
export const AcmevoiceBotMini = ({ className = "" }: { className?: string }) => (
  <motion.div
    className={`relative w-5 h-5 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center ${className}`}
    whileHover={{ scale: 1.1, borderColor: "hsl(166 72% 45% / 0.5)" }}
    transition={{ duration: 0.2 }}
  >
    <div className="flex gap-0.5">
      {[0.5, 1, 0.5].map((h, i) => (
        <div key={i} className="w-0.5 bg-primary/60 rounded-full" style={{ height: 4 * h }} />
      ))}
    </div>
  </motion.div>
);

// Bot icon for chat/transcript
export const AcmevoiceBotIcon = ({
  speaking = false,
  className = "",
}: {
  speaking?: boolean;
  className?: string;
}) => (
  <div className={`relative ${className}`}>
    <motion.div
      className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center"
      animate={speaking ? { scale: [1, 1.03, 1] } : {}}
      transition={{ duration: 0.6, repeat: speaking ? Infinity : 0 }}
    >
      <div className="flex gap-0.5">
        {[0.4, 0.8, 1, 0.8, 0.4].map((h, i) => (
          <motion.div
            key={i}
            className="w-0.5 bg-primary/60 rounded-full"
            animate={speaking ? { height: [3, 8 * h, 3] } : { height: 3 }}
            transition={{ duration: 0.8, repeat: speaking ? Infinity : 0, delay: i * 0.08 }}
          />
        ))}
      </div>
    </motion.div>
    {speaking && (
      <motion.div
        className="absolute -inset-1 rounded-full border border-primary/30"
        animate={{ scale: [1, 1.2], opacity: [0.4, 0] }}
        transition={{ duration: 1, repeat: Infinity }}
      />
    )}
  </div>
);

export default AcmevoiceBot;
