import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Cpu, ShoppingBag } from "lucide-react";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Self-Correcting RAG Agent",
      description: "Reduced model hallucination by 80% using LangGraph and Llama 3. Built an intelligent retrieval system that validates and corrects its own outputs.",
      tags: ["LangGraph", "Llama 3", "RAG", "Python"],
      icon: Sparkles,
      metric: "80%",
      metricLabel: "Hallucination Reduction",
      link: "#",
    },
    {
      title: "Efficient LLM Fine-Tuning",
      description: "Fine-tuned Gemma 2B on a single GPU using PEFT/LoRA, reducing VRAM by 75%. Achieved production-ready performance with minimal resources.",
      tags: ["PEFT", "LoRA", "Gemma 2B", "MLOps"],
      icon: Cpu,
      metric: "75%",
      metricLabel: "VRAM Reduction",
      link: "#",
    },
    {
      title: "Multimodal Shopping Assistant",
      description: "Developed a RAG-based assistant using Google Gemini Pro Vision that analyzes product images to answer user queries via a Streamlit interface.",
      tags: ["Python", "Streamlit", "Gemini Pro Vision", "LangChain"],
      icon: ShoppingBag,
      metric: "Multimodal",
      metricLabel: "Image-based Q&A",
      link: "https://github.com/mohan120105/multimodal-shopping-assistant",
    },
  ];

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
            Featured Work
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ 
                y: -8,
                rotateX: 2,
                rotateY: index === 0 ? 2 : index === 2 ? -2 : 0,
              }}
              style={{ transformStyle: "preserve-3d", perspective: 1000 }}
              className="glass-card p-6 rounded-2xl relative group cursor-pointer overflow-hidden block"
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
              
              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
                    <project.icon className="text-primary" size={24} />
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 45 }}
                    className="p-2 rounded-lg bg-muted/50 text-muted-foreground group-hover:text-primary transition-colors"
                  >
                    <ArrowUpRight size={18} />
                  </motion.div>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed text-sm">
                  {project.description}
                </p>

                {/* Metric highlight */}
                <div className="glass-card p-4 rounded-xl mb-6 border-primary/20">
                  <span className="text-2xl font-bold neon-text-cyan">{project.metric}</span>
                  <p className="text-xs text-muted-foreground mt-1">{project.metricLabel}</p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-lg text-xs font-medium bg-muted/50 text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
