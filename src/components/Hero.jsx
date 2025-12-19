/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="w-full pt-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span
            className="inline-block mb-4 px-3 py-1 text-sm rounded-full 
            bg-turmeric/20 
            text-jaggery"
          >
            Makar Sankranti • Pongal Specials
          </span>

          <h1 className="text-3xl md:text-5xl leading-tight mb-5">
            Sweetness of Pongal, <br />
            made the{" "}
            <span className="text-banana">
              traditional way
            </span>
          </h1>

          <p className="text-gray-700 mb-8 max-w-md">
            Handmade jaggery sweets prepared during the harvest festival using
            age-old South Indian recipes. No preservatives. Just tradition.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href="#products"
              className="bg-clay text-white px-6 py-3 rounded-md text-sm font-medium"
            >
              Explore Festival Sweets
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href="#about"
              className="border border-jaggery text-jaggery
              px-6 py-3 rounded-md text-sm hover:bg-jaggery hover:text-white"
            >
              Our Story
            </motion.a>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative mt-8 md:mt-0"
        >
          <div className="aspect-square rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://imgs.search.brave.com/RcmcYgso-u1O-Pz25zBhLUho_4EU79Ca8fLe_ElEQe4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/cGxhdHRlcnNoYXJl/LmNvbS9zdG9yYWdl/LzIwMjUvMDgvU3dl/ZXQtUG9uZ2FsLVJl/Y2lwZS1BdXRoZW50/aWMtU2Fra2FyYWkt/UG9uZ2FsLUNoYWtr/YXJhLVBvbmdhbC03/Njh4NzY4LndlYnA"
              alt="Traditional Pongal sweets"
              className="w-full h-full object-cover"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute -bottom-4 -left-4 bg-white px-4 py-2 rounded-lg shadow-md text-sm"
          >
            🌾 Festival-made • Limited batches
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
