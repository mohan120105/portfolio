import { motion } from "framer-motion";
import { Calendar, Building2 } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      title: "Gen AI Intern",
      company: "Brain O Vision",
      date: "Dec 2025 - March 2026 (Present)",
      description: "Working on Generative AI solutions, developing cutting-edge AI applications and exploring the latest advancements in the field.",
      skills: ["Generative AI", "LLMs", "Python", "RAG"],
    },
    {
      title: "AI & ML Intern",
      company: "Edunet Foundation",
      date: "May 2025 - June 2025",
      description: "Focused on core AI/ML development, building machine learning models and implementing AI solutions for real-world problems.",
      skills: ["Machine Learning", "Python", "TensorFlow", "Data Analysis"],
    },
    {
      title: "Intern Django Developer",
      company: "Top Notch Software Solutions",
      date: "June 2024 - July 2024",
      description: "Engineered a comprehensive Library Management System using Django framework. Implemented user authentication, book inventory management, and automated borrowing workflows.",
      skills: ["Django", "Python", "PostgreSQL", "REST APIs"],
    },
  ];

  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
            Experience
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Professional <span className="gradient-text">Journey</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-primary/20 transform md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title + exp.company}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`relative flex items-start gap-6 mb-8 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline node */}
              <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-10">
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="w-4 h-4 rounded-full bg-primary shadow-[0_0_20px_hsl(var(--neon-cyan)/0.6)] border-2 border-background"
                />
              </div>

              {/* Card */}
              <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] glass-card p-6 rounded-2xl ${
                index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'
              }`}>
                {/* Date badge */}
                <div className="flex items-center gap-2 mb-3">
                  <Calendar size={14} className="text-primary" />
                  <span className="text-sm text-primary font-medium">{exp.date}</span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-foreground mb-1">
                  {exp.title}
                </h3>

                {/* Company */}
                <div className="flex items-center gap-2 mb-4">
                  <Building2 size={14} className="text-muted-foreground" />
                  <span className="text-muted-foreground">{exp.company}</span>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {exp.description}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-primary/10 border border-primary/20 text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
