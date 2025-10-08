import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

const StatsSection = ({ stats }: any) => {
  return (
    <section className="py-16 bg-gradient-to-r from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat: any, index: number) => (
            <motion.div
              key={stat.label}
              {...fadeUp(index * 0.1)}
              className="text-center"
            >
              {/* Icon container */}
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl mb-4 border border-primary/20">
                <stat.icon className="w-8 h-8 text-primary" />
              </div>

              {/* Stat value */}
              <div className="text-3xl font-bold text-primary mb-2">
                {stat.value}
              </div>

              {/* Stat label */}
              <div className="text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
