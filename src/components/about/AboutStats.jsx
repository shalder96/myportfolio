import { motion } from "framer-motion";
import StatCard from "./StateCard";
import {statsData} from "../../data/statsData"

const AboutStats = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="grid grid-cols-2 gap-4 mt-8 md:grid-cols-4">
        {statsData.map((stat) => (
          <StatCard key={stat.title} title={stat.title} value={stat.value} />
        ))}
      </div>
    </motion.div>
  );
};

export default AboutStats;
