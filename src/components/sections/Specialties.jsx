import { motion } from "framer-motion";
import cake from "../../assets/images/cake.jpg";
import bread from "../../assets/images/bread.jpg";
import pastry from "../../assets/images/pastry.jpg";
import Container from "../layout/Container";

const specialties = [
  {
    title: "Custom Cakes",
    description: "Beautifully crafted cakes for all occasions.",
    image: cake,
  },
  {
    title: "Fresh Bread",
    description: "Baked daily using traditional recipes.",
    image: bread,
  },
  {
    title: "Pastries",
    description: "Flaky, buttery pastries made fresh every morning.",
    image: pastry,
  },
];

function Specialties() {
  return (
    <section className="py-20 bg-[#fff7f0]">
      <Container>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-12"
        >
          Our Specialties
        </motion.h2>

        <div className="grid gap-8 md:grid-cols-3">
          {specialties.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              {/* Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Specialties;
