import { motion } from "framer-motion";

const TechStackSection = () => {
  const techGroups = [
    {
      title: "GenAI",
      color: "primary",
      items: ["LangChain", "LangGraph", "RAG", "Fine-Tuning"],
    },
    {
      title: "Core ML",
      color: "secondary",
      items: ["TensorFlow", "Scikit-Learn", "Pandas", "MLOps"],
    },
    {
      title: "Dev",
      color: "primary",
      items: ["Django", "SQL", "Git", "Weights & Biases"],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="tech" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
            Tech Stack
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Technical <span className="gradient-text">Arsenal</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {techGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: groupIndex * 0.1 }}
              className="glass-card p-6 rounded-2xl"
            >
              <h3 
                className={`text-lg font-semibold mb-4 ${
                  group.color === "primary" ? "neon-text-cyan" : "neon-text-purple"
                }`}
              >
                {group.title}
              </h3>
              
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2"
              >
                {group.items.map((item) => (
                  <motion.span
                    key={item}
                    variants={itemVariants}
                    whileHover={{ 
                      scale: 1.05, 
                      y: -2,
                      boxShadow: group.color === "primary" 
                        ? "0 0 20px hsl(var(--neon-cyan) / 0.3)" 
                        : "0 0 20px hsl(var(--neon-purple) / 0.3)"
                    }}
                    className={`px-4 py-2 rounded-xl text-sm font-medium cursor-default transition-all duration-300 ${
                      group.color === "primary"
                        ? "bg-primary/10 border border-primary/30 text-primary"
                        : "bg-secondary/10 border border-secondary/30 text-secondary"
                    }`}
                  >
                    {item}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
