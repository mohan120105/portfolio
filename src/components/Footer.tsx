import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Code2, Heart } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Code2, href: "https://leetcode.com", label: "LeetCode" },
    { icon: Mail, href: "mailto:mohanchandaka2005@gmail.com", label: "Email" },
  ];

  return (
    <footer className="py-12 px-4 border-t border-glass-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold gradient-text inline-block mb-2"
            >
              Chandaka Mohan
            </motion.span>
            <p className="text-sm text-muted-foreground flex items-center justify-center md:justify-start gap-1">
              Built with <Heart size={14} className="text-primary" /> using React & Tailwind
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-3 glass-card-hover rounded-xl text-muted-foreground hover:text-primary transition-colors"
                aria-label={social.label}
              >
                <social.icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-glass-border text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Chandaka Mohan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
