"use client";
import React from "react";
import { motion } from "framer-motion";

const products = [
  {
    name: "ChatGPT Pro",
    desc: "AI assistant for writing, coding, and creativity.",
    link: "#",
    img: "https://cdn.openai.com/labs/images/AIsample1.jpg",
  },
  {
    name: "Jasper AI",
    desc: "Create marketing copy and content 10x faster.",
    link: "#",
    img: "https://cdn.openai.com/labs/images/AIsample2.jpg",
  },
  {
    name: "RevolCam X1",
    desc: "Smart AI-powered camera for content creators.",
    link: "#",
    img: "https://cdn.openai.com/labs/images/AIsample3.jpg",
  },
  {
    name: "NeuroPods",
    desc: "AI noise-canceling earbuds that learn your sound profile.",
    link: "#",
    img: "https://cdn.openai.com/labs/images/AIsample4.jpg",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero */}
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16 px-8 text-center">
        <motion.h1
          className="text-4xl md:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Discover the Future with AI Tools & Smart Gadgets
        </motion.h1>
        <p className="text-lg opacity-90 max-w-2xl mx-auto mb-6">
          Explore cutting-edge products powered by artificial intelligence to
          boost your productivity, creativity, and everyday life.
        </p>
        <a
          href="#products"
          className="bg-white text-indigo-700 font-semibold px-6 py-3 rounded-full shadow hover:bg-gray-200 transition"
        >
          Browse Featured Tools
        </a>
      </header>

      {/* Featured Products */}
      <section id="products" className="py-16 px-8 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">
          🔥 Featured AI Tools & Gadgets
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
              whileHover={{ scale: 1.05 }}
            >
              <img src={p.img} alt={p.name} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="font-bold text-xl mb-2">{p.name}</h3>
                <p className="text-gray-600 mb-4">{p.desc}</p>
                <a
                  href={p.link}
                  className="text-indigo-600 font-medium hover:underline"
                >
                  Get it Now →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-indigo-700 text-white py-16 text-center">
        <motion.h2
          className="text-3xl font-bold mb-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Ready to Build Your AI Toolkit?
        </motion.h2>
        <p className="text-lg opacity-90 mb-6">
          Join thousands of professionals upgrading their work with AI-powered solutions.
        </p>
        <a
          href="#"
          className="bg-white text-indigo-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
        >
          Start Now
        </a>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-gray-900 text-gray-400">
        © {new Date().getFullYear()} AI Tools Hub. Powered by your affiliate brand.
      </footer>
    </div>
  );
}

export default App;
