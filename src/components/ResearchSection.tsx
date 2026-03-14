import { motion } from "framer-motion";
import { BookOpen, Users, Globe, Award } from "lucide-react";

const stats = [
  { icon: BookOpen, value: "1,200+", label: "Publicaciones Científicas" },
  { icon: Users, value: "350+", label: "Investigadores Activos" },
  { icon: Globe, value: "45", label: "Países Colaboradores" },
  { icon: Award, value: "28", label: "Premios Internacionales" },
];

const papers = [
  {
    title: "Detección temprana de Alzheimer mediante redes neuronales convolucionales",
    journal: "Nature Neuroscience",
    year: 2026,
    impact: "Alto",
  },
  {
    title: "Modelo predictivo de epilepsia basado en análisis EEG con transformers",
    journal: "The Lancet Neurology",
    year: 2026,
    impact: "Alto",
  },
  {
    title: "Segmentación automática de tumores cerebrales usando U-Net mejorada",
    journal: "Brain",
    year: 2025,
    impact: "Medio",
  },
];

const ResearchSection = () => {
  return (
    <section id="investigacion" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Investigación y <span className="text-primary">Desarrollo</span>
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Nuestro equipo de investigación trabaja en la vanguardia de la neurociencia computacional.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="mb-16 grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="neural-border rounded-xl bg-card p-6 text-center"
            >
              <stat.icon className="mx-auto mb-3 h-8 w-8 text-primary" />
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Recent papers */}
        <h3 className="mb-6 text-xl font-semibold text-foreground">Publicaciones Recientes</h3>
        <div className="space-y-4">
          {papers.map((paper, i) => (
            <motion.div
              key={paper.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="neural-border flex items-center justify-between rounded-xl bg-card p-5 transition-all hover:neural-glow"
            >
              <div>
                <h4 className="text-sm font-semibold text-foreground md:text-base">{paper.title}</h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  {paper.journal} · {paper.year}
                </p>
              </div>
              <span className="ml-4 shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                Impacto {paper.impact}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResearchSection;
