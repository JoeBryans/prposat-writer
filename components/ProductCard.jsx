import React from "react";
import { motion } from "framer-motion";

export default function ProductCard({ name, desc, link, img }) {
    return (
        <motion.div
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
            whileHover={{ scale: 1.05 }}
        >
            <img src={img} alt={name} className="w-full h-48 object-cover" />
            <div className="p-6">
                <h3 className="font-bold text-xl mb-2">{name}</h3>
                <p className="text-gray-600 mb-4">{desc}</p>
                <a href={link} className="text-indigo-600 font-medium hover:underline">
                    Get it Now →
                </a>
            </div>
        </motion.div>
    );
}
