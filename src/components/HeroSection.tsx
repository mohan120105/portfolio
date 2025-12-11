import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Code2 } from "lucide-react";

const HeroSection = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Code2, href: "https://leetcode.com", label: "LeetCode" },
    { icon: Mail, href: "mailto:mohanchandaka2005@gmail.com", label: "Email" },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="glass-card p-8 md:p-12 max-w-4xl w-full relative overflow-hidden"
      >
        {/* Subtle glow effect */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-secondary/20 rounded-full blur-3xl" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative z-10"
        >
          {/* Split Layout: Image + Text */}
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex-shrink-0"
            >
              <div className="relative">
                {/* Glow ring */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-secondary to-primary blur-md opacity-60 animate-pulse" />
                <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full border-4 border-primary overflow-hidden shadow-[0_0_30px_hsl(var(--neon-cyan)/0.5)]">
                  <img
                    src="/placeholder.svg"
                    alt="Chandaka Mohan"
                    className="w-full h-full object-cover bg-muted"
                  />
                </div>
              </div>
            </motion.div>

            {/* Text Content */}
            <div className="text-center md:text-left flex-1">
              {/* Badge */}
              <motion.span
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-primary/10 border border-primary/30 text-primary mb-4"
              >
                Available for opportunities
              </motion.span>
              
              {/* Main headline */}
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight">
                <span className="gradient-text">Architecting</span>
                <br />
                <span className="text-foreground">Intelligence.</span>
              </h1>
              
              {/* Subheadline */}
              <p className="text-base md:text-lg text-muted-foreground mb-6 max-w-xl">
                <span className="text-foreground font-medium">Chandaka Mohan</span>
                <span className="mx-2 text-primary">|</span>
                AI/ML Engineer
                <span className="mx-2 text-secondary">|</span>
                RAG & LLM Specialist
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-6">
                <motion.a
                  href="#projects"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="glass-button-primary rounded-xl"
                >
                  View Work
                </motion.a>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="glass-button rounded-xl text-foreground"
                >
                  Contact
                </motion.a>
              </div>
              
              {/* Social Icons */}
              <div className="flex justify-center md:justify-start gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="p-3 glass-card-hover rounded-xl text-muted-foreground hover:text-primary transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
