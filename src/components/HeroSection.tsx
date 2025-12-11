import { motion } from "framer-motion";
// import { Github, Linkedin, Mail } from "lucide-react";
import { Github, Linkedin, Mail, Code } from "lucide-react"; 
// Changed Code2 to Code

// --- 1. Reusable Social Tile Component ---
const SocialTile = ({ href, icon, label }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ 
      scale: 1.1, 
      y: -5,
      backgroundColor: "rgba(6, 182, 212, 0.1)", // Cyan tint
      borderColor: "rgba(6, 182, 212, 0.5)"     // Cyan border
    }}
    whileTap={{ scale: 0.95 }}
    className="
      group relative flex items-center justify-center
      w-14 h-14 rounded-2xl
      bg-white/5 border border-white/10 backdrop-blur-md
      shadow-lg transition-all duration-300
      hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]
    "
    aria-label={label}
  >
    {/* Icon Container */}
    <div className="text-gray-400 group-hover:text-cyan-400 transition-colors duration-300">
      {icon}
    </div>
    
    {/* Hover Tooltip */}
    <span className="absolute -bottom-8 opacity-0 group-hover:opacity-100 text-[10px] tracking-wider uppercase text-cyan-400 font-bold transition-opacity duration-300 whitespace-nowrap">
      {label}
    </span>
  </motion.a>
);

// --- 2. Main Hero Section ---
const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center px-6 py-20 overflow-hidden relative">
      
      {/* Background Gradients (Optional: Adds subtle depth behind everything) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-900/20 rounded-full blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-7xl mx-auto w-full"
      >
        {/* Asymmetric Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 items-center">
          
          {/* PHOTO COLUMN: Order 1 on Mobile (Top), Order 2 on Desktop (Right) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            /* Layout Fix: lg:justify-start + lg:pl-10 moves image closer to text */
            className="order-1 lg:order-2 lg:col-span-2 flex justify-center lg:justify-start lg:pl-10 relative"
          >
            <div className="relative group">
              {/* Animated Glow Backdrop */}
              <div className="absolute -inset-10 rounded-[40px] bg-gradient-to-br from-cyan-500/20 via-purple-500/10 to-transparent blur-3xl opacity-50 group-hover:opacity-70 transition-opacity duration-500" />
              
              {/* Glass Card Border */}
              <div className="absolute -inset-1 rounded-[32px] bg-white/10 blur-sm" />
              
              {/* Main Photo Container */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-[30px] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(6,182,212,0.25)]">
                <img
                  src="/profile.jpg" // Ensure this file exists in your public folder
                  alt="Chandaka Mohan"
                  /* crop-top ensures your AI portrait head isn't cut off */
                  className="w-full h-full object-cover object-top bg-gray-900"
                />
              </div>
            </div>
          </motion.div>

          {/* TEXT COLUMN: Order 2 on Mobile (Bottom), Order 1 on Desktop (Left) */}
          <div className="order-2 lg:order-1 lg:col-span-3 text-left z-10">
            
            {/* 'Available' Badge */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              Available for Opportunities
            </motion.div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 tracking-tight">
              <span className="text-white">Chandaka</span> <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
                Mohan
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl text-gray-400 mb-8 max-w-2xl leading-relaxed">
              AI/ML Engineer specializing in <span className="text-cyan-300">RAG Agents</span> & <span className="text-purple-300">LLM Fine-Tuning</span>. 
              Bridging the gap between complex Deep Learning theory and scalable solutions.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-cyan-500 text-black font-bold rounded-2xl shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all"
              >
                View Work
              </motion.a>
              
              <motion.a
                href="mailto:mohanchandaka2005@gmail.com"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-white/5 border border-white/10 text-white font-medium rounded-2xl hover:bg-white/10 backdrop-blur-sm transition-all"
              >
                Contact Me
              </motion.a>
            </div>

            {/* NEW: Holographic Social Tiles */}
            <div className="flex gap-4 items-center mt-2">
              
              <SocialTile 
                href="https://github.com/mohan120105" 
                label="GitHub" 
                icon={<Github size={24} strokeWidth={1.5} />} 
              />

              <SocialTile 
                href="https://www.linkedin.com/in/mohan1201/" 
                label="LinkedIn" 
                icon={<Linkedin size={24} strokeWidth={1.5} />} 
              />

 <SocialTile 
  href="https://leetcode.com/u/mohanchandaka2005/" 
  label="LeetCode" 
  icon={<Code size={24} strokeWidth={1.5} />} 
/>

              <SocialTile 
                href="mailto:mohanchandaka2005@gmail.com" 
                label="Email" 
                icon={<Mail size={24} strokeWidth={1.5} />} 
              />

            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;