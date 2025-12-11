import { motion } from "framer-motion";
import { Award } from "lucide-react";

const CertificationsSection = () => {
  const certifications = [
    {
      title: "Certification 1",
      image: "/placeholder.svg",
    },
    {
      title: "Certification 2",
      image: "/placeholder.svg",
    },
    {
      title: "Certification 3",
      image: "/placeholder.svg",
    },
    {
      title: "Certification 4",
      image: "/placeholder.svg",
    },
    {
      title: "Certification 5",
      image: "/placeholder.svg",
    },
    {
      title: "Certification 6",
      image: "/placeholder.svg",
    },
  ];

  return (
    <section id="certifications" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
            Achievements
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            <span className="gradient-text">Certifications</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="glass-card p-4 rounded-2xl group cursor-pointer overflow-hidden"
            >
              {/* Certificate Image */}
              <div className="relative mb-4 rounded-xl overflow-hidden bg-muted/30 aspect-[4/3]">
                <motion.img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                {/* Hover glow overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Certificate Title */}
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                  <Award size={16} className="text-primary" />
                </div>
                <h3 className="text-foreground font-semibold group-hover:text-primary transition-colors">
                  {cert.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
