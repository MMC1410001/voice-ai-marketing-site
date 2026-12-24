import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding bg-background relative overflow-hidden">
      <div className="absolute inset-0">
        <div
          className="absolute top-20 left-10 w-96 h-96 rounded-full opacity-[0.20] dark:opacity-[0.20] blur-3xl"
          style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-20 right-20 w-80 h-80 rounded-full opacity-[0.16] dark:opacity-[0.16] blur-3xl"
          style={{ background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-[0.14] dark:opacity-[0.14] blur-3xl"
          style={{ background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/98 to-background" />
      </div>

      <div className="container-custom relative max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="heading-lg text-foreground mb-6">
            Ready to Get <span className="gradient-text">Started?</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Transform your customer experience with AI-powered voice agents.
            Let's discuss how Acmevoice can help your business.
          </p>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            {(() => {
              const pathname = usePathname();
              const regionalPrefix = pathname.startsWith("/ar-sa") ? "/ar-sa" : pathname.startsWith("/en-sa") ? "/en-sa" : "";
              return (
                <Link
                  href={`${regionalPrefix}/contact`}
                  className="inline-flex items-center gap-2 px-10 py-5 rounded-xl font-semibold text-white transition-all shadow-xl btn-primary text-lg"
                >
                  Contact Us
                  <ArrowRight className="w-5 h-5 rtl-flip" />
                </Link>
              );
            })()}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
