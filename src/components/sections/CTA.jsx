import { motion } from "framer-motion";
import bakeryCTA from "../../assets/images/bakeryCTA.jpg" // 

function CTA() {
  return (
    <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
      
      {/* Background Image */}
      <img
        src={bakeryCTA}
        alt="Bakery background"
        className="absolute inset-0 w-full h-full object-cover blur-sm scale-105"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl px-6 text-center text-white">
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-6"
        >
          Freshly Baked Every Day
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-8 text-lg"
        >
          Visit our bakery or place your order for warm, handmade delights.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-[#8b4513] px-8 py-3 rounded-full font-semibold"
        >
          Visit Our Bakery
        </motion.button>

      </div>
    </section>
  );
}

export default CTA;
