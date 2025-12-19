/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";

const items = [
  {
    icon: "🌾",
    title: "Festival-only Preparation",
    text: "Made only during Pongal season, not mass-produced.",
  },
  {
    icon: "🥣",
    title: "Traditional Methods",
    text: "Prepared slowly using age-old South Indian recipes.",
  },
  {
    icon: "🚫",
    title: "No Preservatives",
    text: "No artificial flavors, colors, or chemicals.",
  },
  {
    icon: "🤝",
    title: "Personal Order Handling",
    text: "Every order is personally confirmed with the customer.",
  },
];

export default function Trust() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl text-center mb-12"
        >
          Made With Care & Tradition
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-6 rounded-xl border text-center"
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <h4 className="font-semibold mb-2">{item.title}</h4>
              <p className="text-sm text-gray-600">{item.text}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
