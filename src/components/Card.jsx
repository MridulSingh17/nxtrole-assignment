import React from "react";
import { motion } from "framer-motion";

const Card = ({ title, description }) => {
  return (
    <motion.div
      className="bg-white border border-blue-100 p-10 rounded-3xl shadow-md hover:shadow-blue-200 transition-all duration-300 hover:-translate-y-2 w-full min-h-[320px] flex flex-col justify-start"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ scale: 1.03 }}
    >
      <h3 className="text-2xl font-semibold text-blue-700 mb-4">{title}</h3>
      <p className="text-gray-800 text-base leading-relaxed">{description}</p>
    </motion.div>
  );
};

export default Card;
