import { motion } from "motion/react";

export const Hero = () => {
  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24 max-w-7xl mx-auto px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="font-display text-5xl md:text-8xl font-bold leading-tight tracking-tighter mb-8 text-black">
          The Future of <span className="text-red-600">Global</span> <br /> Journalism.
        </h1>
        <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto mb-10">
          Real-time, AI-summarized insights delivered with cinematic precision.
        </p>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-red-600 hover:bg-red-700 text-white px-10 py-5 rounded-full font-bold text-lg"
        >
          Explore Headlines
        </motion.button>
      </motion.div>
    </section>
  );
};
