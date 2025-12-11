import { motion } from "framer-motion";
import { FileText, ExternalLink } from "lucide-react";

const ResearchSection = () => {
  return (
    <section id="research" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
            Research & Publications
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Academic Contributions
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.01 }}
          className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden group cursor-pointer"
        >
          {/* Accent gradient */}
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary via-secondary to-primary rounded-l-2xl" />
          
          <div className="relative z-10 pl-4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-secondary/10 border border-secondary/20 shrink-0">
                <FileText className="text-secondary" size={24} />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-secondary/10 border border-secondary/30 text-secondary">
                    Peer Reviewed
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 border border-primary/30 text-primary">
                    Published
                  </span>
                </div>
                
                <h3 className="text-lg md:text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  Survey on Bank Fraud Detection
                </h3>
                
                <p className="text-muted-foreground mb-4">
                  Comprehensive peer-reviewed survey exploring machine learning approaches 
                  for detecting fraudulent activities in banking systems.
                </p>
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <span className="text-sm text-muted-foreground font-mono">
                    DOI: 10.26634/jdf.2.2.21414
                  </span>
                  <motion.a
                    href="https://doi.org/10.26634/jdf.2.2.21414"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
                  >
                    View Publication
                    <ExternalLink size={14} />
                  </motion.a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ResearchSection;
