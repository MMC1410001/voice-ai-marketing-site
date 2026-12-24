import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { getIntegrationLogo } from "../../config/assets";

const GCP_ASSETS_URL = process.env.NEXT_PUBLIC_GCP_ASSETS_URL || "https://storage.googleapis.com/acmevoice-website-assets";

const integrations = [
  { name: "WhatsApp", logo: `${GCP_ASSETS_URL}/integrations/whatsapp.png` },
  { name: "Calendly", logo: `${GCP_ASSETS_URL}/integrations/677a5c91793a5-Calendly.png` },
  { name: "ElevenLabs", logo: `${GCP_ASSETS_URL}/integrations/ElevenLabs_logo.png` },
  { name: "Exotel", logo: `${GCP_ASSETS_URL}/integrations/exotel.png` },
  { name: "FedEx", logo: `${GCP_ASSETS_URL}/integrations/NicePng_fedex-logo-png-transparent_802295.png` },
  { name: "Twilio", logo: `${GCP_ASSETS_URL}/integrations/pngwing.com.png` },
  { name: "ServiceNow", logo: `${GCP_ASSETS_URL}/integrations/ServiceNow_logo_PNG5.png` },
  { name: "Tata", logo: `${GCP_ASSETS_URL}/integrations/TTML.NS_BIG.png` },
];

const IntegrationsSection = () => {
  const pathname = usePathname();
  const isRTL = pathname.startsWith("/ar-sa");

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Cool animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
        <div
          className="absolute top-20 left-20 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-20 right-20 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)' }}
        />
      </div>

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="heading-lg text-foreground mb-4">
            Seamless <span className="gradient-text">Integrations</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Connect with your favorite tools and platforms effortlessly
          </p>
        </motion.div>

        {/* Infinite Scrolling Logos */}
        <div className="relative">
          <div className="flex overflow-hidden" dir="ltr">
            <motion.div
              className="flex gap-12 items-center"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 60,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              {[...integrations, ...integrations, ...integrations, ...integrations].map((integration, idx) => (
                <div
                  key={idx}
                  className="flex-shrink-0 w-32 h-20 flex items-center justify-center p-4 rounded-xl border border-border backdrop-blur-sm hover:scale-105 transition-all"
                  style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                >
                  <img
                    src={integration.logo}
                    alt={integration.name}
                    style={{ width: '80px', height: '40px', objectFit: 'contain' }}
                    onError={(e) => {
                      console.error(`Failed to load image: ${integration.logo}`);
                      e.currentTarget.style.display = 'none';
                    }}
                    onLoad={() => console.log(`Loaded: ${integration.logo}`)}
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntegrationsSection;
