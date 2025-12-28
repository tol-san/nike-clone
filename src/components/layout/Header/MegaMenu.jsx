

import { motion } from "framer-motion";

const MegaMenu = ({ data }) => {
  return (
    <motion.div
      initial={{ opacity: 1, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 1, y: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="absolute top-full left-0 w-full bg-white shadow-lg py-12 z-50"
    >
      <motion.section
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.02,
            },
          },
        }}
        className="flex justify-between max-w-7xl mx-auto"
      >
        <div></div>
        {data.section.map((section) => (
          <motion.div
            key={section.id}
            variants={{
              hidden: { opacity: 0, y: -10 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <h3 className="text-sm font-semibold mb-3 text-nike-gray-900">
              {section.title}
            </h3>
            <ul className="space-y-2">
              {section.items.map((item) => (
                <li
                  className="text-xs text-nike-gray-500 hover:text-nike-gray-900 transition-colors"
                  key={item}
                >
                  <a href="#" className="block py-1">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
        <div></div>
      </motion.section>
    </motion.div>
  );
};

export default MegaMenu;
