/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";

export default function FestivalIntro() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-5xl mx-auto px-4 text-center">
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl mb-6"
        >
          Why Pongal is Special
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          viewport={{ once: true }}
          className="text-gray-700 max-w-3xl mx-auto leading-relaxed"
        >
          Pongal is a harvest festival — a time to express gratitude to nature,
          farmers, and the Sun. Traditionally, sweets made with rice, ghee and
          jaggery are prepared at home and shared with family and neighbors.
          <br /><br />
          Our products are prepared only during the festival season, following
          the same methods passed down through generations — slow cooking,
          natural ingredients, and small batches.
        </motion.p>

      </div>
    </section>
  );
}
