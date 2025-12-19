import { motion } from "framer-motion";

const reasons = [
  {
    title: "Fresh Ingredients",
    description: "We use only high-quality, fresh ingredients every day.",
    icon: "🥖",
  },
  {
    title: "Handmade Daily",
    description: "All our baked goods are prepared fresh every morning.",
    icon: "👩‍🍳",
  },
  {
    title: "Hygienic Kitchen",
    description: "Cleanliness and food safety are our top priorities.",
    icon: "🧼",
  },
  {
    title: "Loved by Locals",
    description: "Trusted and loved by our community for years.",
    icon: "❤️",
  },
];

function WhyChooseUs() {
  return (
    <section className="py-20 bg-[#fffaf3]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-12"
        >
          Why Choose Us
        </motion.h2>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-4">
          {reasons.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-6 text-center shadow-md"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;
