import { motion } from "framer-motion";
import { GraduationCap, Brain, Database } from "lucide-react";

const AboutSection = () => {
  const highlights = [
    { icon: GraduationCap, label: "B.Tech AI & ML", value: "9.0 CGPA" },
    { icon: Brain, label: "Deep Learning", value: "Specialist" },
    { icon: Database, label: "SQL & Python", value: "Expert" },
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 md:p-10 relative overflow-hidden"
        >
          {/* Background accent */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          
          <div className="relative z-10">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block"
            >
              About Me
            </motion.span>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Turning Data Into
              <span className="gradient-text"> Decisions</span>
            </h2>
            
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              B.Tech Graduate in AI & ML with a <span className="text-primary font-medium">9.0 CGPA</span>. 
              Passionate about solving complex business problems using Deep Learning, SQL, and Python. 
              I specialize in building intelligent systems that bridge the gap between cutting-edge 
              research and real-world applications.
            </p>
            
            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card-hover p-4 rounded-xl text-center"
                >
                  <item.icon className="mx-auto mb-2 text-primary" size={24} />
                  <p className="text-foreground font-semibold">{item.value}</p>
                  <p className="text-muted-foreground text-sm">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
