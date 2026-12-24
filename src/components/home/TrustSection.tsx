import { motion } from "framer-motion";
import { companyStats, successMetrics } from "@/data/mockData";

const TrustSection = () => {
  const logos = [
    "Emirates Digital", "Gulf Finance", "Prime Hotels", "ShopDirect",
    "AutoHouse", "HealthFirst", "Connect Telecom", "Luxury Resorts"
  ];

  return (
    <section className="section-padding section-elevated">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="heading-xl text-foreground mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Enterprise organizations across the Middle East and beyond rely on Acmevoice
          </p>
        </motion.div>

        {/* Logo Wall */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-x-12 gap-y-6 mb-20"
        >
          {logos.map((logo, idx) => (
            <motion.div
              key={logo}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="text-muted-foreground/50 text-sm font-medium tracking-wide hover:text-muted-foreground transition-colors"
            >
              {logo}
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-8">
          {companyStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center"
            >
              <p className="text-4xl md:text-5xl font-display font-medium text-foreground mb-2">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-16 border-t border-border/50" />

        {/* Success Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="heading-md text-foreground mb-2">Measurable Results</h3>
          <p className="text-muted-foreground text-sm">Average improvements across our enterprise clients</p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6">
          {successMetrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="card-elevated p-6 text-center"
            >
              <p className="text-3xl font-display font-medium text-foreground mb-1">
                {metric.value}
              </p>
              <p className="text-xs text-muted-foreground">{metric.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
