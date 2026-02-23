import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen bg-[#114B3A] overflow-hidden flex items-center justify-center pt-20">
      
      {/* --- Moving Background Elements --- */}
      <motion.div 
        animate={{ y: [0, -30, 0], x: [0, 20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[10%] left-[-5%] w-96 h-96 bg-[#165a46] rounded-full mix-blend-multiply blur-xl opacity-70"
      />
      <motion.div 
        animate={{ y: [0, 40, 0], x: [0, -30, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[-10%] right-[-5%] w-[40rem] h-[40rem] bg-[#0c3a2c] rounded-full mix-blend-multiply blur-2xl opacity-80"
      />
      
      {/* Image styling inspiration: Large geometric pill shape in background */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute right-10 top-1/2 -translate-y-1/2 w-3/4 h-[60%] bg-[#175E4A] rounded-l-[100px] shadow-2xl opacity-60 z-0 hidden lg:block"
      />

      {/* --- Main Content Container --- */}
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-start lg:items-center lg:text-center max-w-5xl">
        
        {/* Animated Heading */}
        <motion.h1 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-6xl lg:text-7xl font-serif text-white leading-tight mb-8"
        >
          We Build Technology That Works for Your Business.
        </motion.h1>

        {/* Animated Text Block (Pill shape to match image aesthetics) */}
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-[#18614c] bg-opacity-80 backdrop-blur-md rounded-[2rem] p-8 md:p-10 shadow-xl max-w-4xl text-left border border-[#207a61]"
        >
          <p className="text-[#a8d5c4] text-lg md:text-xl leading-relaxed mb-6 font-light">
            Aavaran Technologies LLP is a Thane-based IT services startup that helps organizations solve complex technology challenges through disciplined engineering, strategic consulting, and reliable delivery. We work with growth-stage startups, scaling businesses, and everyone in between.
          </p>
          <p className="text-white text-lg md:text-xl leading-relaxed font-medium">
            We are not generalists. We are technology practitioners who take your business outcomes seriously.
          </p>
        </motion.div>

        {/* Animated CTA Buttons */}
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 flex flex-col sm:flex-row gap-6"
        >
          {/* Redirects to /contact as requested */}
          <Link to="/contact" className="group flex items-center justify-center gap-3 bg-white text-[#114B3A] px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-lg">
            Start a Conversation
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link to="/services" className="group flex items-center justify-center gap-3 bg-transparent border-2 border-[#54a48b] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#18614c] hover:border-white transition-all duration-300">
            Explore Our Services
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;