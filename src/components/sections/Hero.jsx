import { motion } from "framer-motion";
import Container from "../layout/Container";
import heroImage from "../../assets/images/backery-hero.jpg";


function Hero() {
  return (
    <section className="relative min-h-screen bg-cover bg-center"
              style={{ backgroundImage: `url(${heroImage})` }}>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 flex items-center min-h-screen">
        <Container>
          <div className="text-center">

            <motion.h1
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white text-4xl md:text-6xl font-bold mb-4"
            >
              Freshly Baked Every Morning
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-200 text-lg mb-6"
            >
              Delicious breads, cakes, and pastries made with love and the
              finest ingredients.
            </motion.p>

            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-medium"
            >
              Visit Our Bakery
            </motion.button>

          </div>
        </Container>
      </div>

    </section>
  );
}

export default Hero;
