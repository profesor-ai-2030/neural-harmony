import { motion } from "framer-motion";
import { Brain, Waves, ScanLine, Cpu, Activity, FileSearch } from "lucide-react";
import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: Brain,
    title: "Mapeo Cerebral 3D",
    description: "Visualización tridimensional de estructuras cerebrales con resolución submilimétrica para identificar anomalías.",
    path: "/mapeo-cerebral",
  },
  {
    icon: Waves,
    title: "Análisis EEG Inteligente",
    description: "Procesamiento de señales electroencefalográficas con algoritmos de deep learning para detección de patrones.",
    path: "/analisis-eeg",
  },
  {
    icon: ScanLine,
    title: "Neuroimagen Avanzada",
    description: "Análisis automatizado de resonancias magnéticas y tomografías con segmentación por IA.",
    path: "/neuroimagen",
  },
  {
    icon: Cpu,
    title: "Redes Neuronales Profundas",
    description: "Modelos entrenados con millones de casos clínicos para diagnósticos precisos y predicciones.",
    path: "/redes-neuronales",
  },
  {
    icon: Activity,
    title: "Monitoreo en Tiempo Real",
    description: "Seguimiento continuo de actividad neuronal con alertas inteligentes y análisis predictivo.",
    path: "/monitoreo",
  },
  {
    icon: FileSearch,
    title: "Informes Automatizados",
    description: "Generación automática de reportes clínicos detallados con recomendaciones basadas en evidencia.",
    path: "/informes",
  },
];

const AnalysisSection = () => {
  const navigate = useNavigate();
  return (
    <section id="analisis" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Análisis <span className="text-primary">Neurológico</span>
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Herramientas de análisis avanzado impulsadas por inteligencia artificial de última generación.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => navigate(feature.path)}
              className="neural-border group cursor-pointer rounded-xl bg-card p-6 transition-all hover:neural-glow"
            >
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary/20">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AnalysisSection;
