/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import ctaBG from '../assets/Ellu_Urundai.png'

export default function CTA() {
  return (
    <section className="relative py-24">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            `url(${ctaBG})`,
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative max-w-5xl mx-auto px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-white/20
          backdrop-blur-sm bg-white/10 p-10 md:p-14"
        >
          <h4 className="text-3xl text-clay md:text-4xl font-semibold mb-4">
            This Pongal, Eat What Feels Like Home
          </h4>

          <p className="max-w-2xl mx-auto mb-8 text-white/90 text-sm md:text-base leading-relaxed">
            Our festival dishes are prepared in small batches using traditional
            methods, jaggery, and love — just like it’s done at home. Once the
            batch is over, we close orders.
          </p>

          <motion.a
            href="#products"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2
            bg-white text-black px-8 py-4 rounded-full
            font-medium shadow-lg"
          >
            Explore Festival Specials
            <span className="text-lg">→</span>
          </motion.a>

          <p className="mt-6 text-xs text-white/70">
            Limited batches · No online payment · Personal confirmation
          </p>
        </motion.div>
      </div>
    </section>
  );
}
