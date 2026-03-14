import { motion } from "framer-motion";
import { useState } from "react";
import { AlertTriangle, CheckCircle, Clock, TrendingUp } from "lucide-react";

const diagnosticCategories = [
  { id: "neurodegenerativas", label: "Neurodegenerativas" },
  { id: "vasculares", label: "Vasculares" },
  { id: "epilepsia", label: "Epilepsia" },
  { id: "tumores", label: "Tumores" },
];

const diagnosticData: Record<string, { name: string; risk: string; accuracy: number }[]> = {
  neurodegenerativas: [
    { name: "Enfermedad de Alzheimer", risk: "Moderado", accuracy: 97.3 },
    { name: "Enfermedad de Parkinson", risk: "Bajo", accuracy: 96.8 },
    { name: "Esclerosis Múltiple", risk: "Bajo", accuracy: 95.1 },
    { name: "ELA", risk: "Bajo", accuracy: 94.5 },
  ],
  vasculares: [
    { name: "Accidente Cerebrovascular", risk: "Alto", accuracy: 98.2 },
    { name: "Aneurisma Cerebral", risk: "Moderado", accuracy: 96.7 },
    { name: "Malformación AV", risk: "Bajo", accuracy: 95.9 },
  ],
  epilepsia: [
    { name: "Epilepsia Focal", risk: "Moderado", accuracy: 97.1 },
    { name: "Epilepsia Generalizada", risk: "Bajo", accuracy: 96.4 },
    { name: "Estado Epiléptico", risk: "Alto", accuracy: 98.5 },
  ],
  tumores: [
    { name: "Glioblastoma", risk: "Alto", accuracy: 97.8 },
    { name: "Meningioma", risk: "Moderado", accuracy: 96.2 },
    { name: "Neurinoma", risk: "Bajo", accuracy: 95.7 },
  ],
};

const riskColors: Record<string, string> = {
  Alto: "text-destructive",
  Moderado: "text-yellow-400",
  Bajo: "text-emerald-400",
};

const riskIcons: Record<string, typeof AlertTriangle> = {
  Alto: AlertTriangle,
  Moderado: Clock,
  Bajo: CheckCircle,
};

const DiagnosticSection = () => {
  const [active, setActive] = useState("neurodegenerativas");

  return (
    <section id="diagnostico" className="relative py-24">
      <div className="absolute inset-0 neural-gradient opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Diagnóstico <span className="text-primary">Inteligente</span>
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Sistema de diagnóstico asistido por IA con detección de más de 150 patologías neurológicas.
          </p>
        </motion.div>

        {/* Category tabs */}
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {diagnosticCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`rounded-lg px-5 py-2.5 text-sm font-medium transition-all ${
                active === cat.id
                  ? "neural-glow bg-primary text-primary-foreground"
                  : "neural-border bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results table */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="neural-border overflow-hidden rounded-xl bg-card"
        >
          <div className="grid grid-cols-3 gap-4 border-b border-border px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <span>Patología</span>
            <span className="text-center">Nivel de Riesgo</span>
            <span className="text-right">Precisión IA</span>
          </div>
          {diagnosticData[active]?.map((item) => {
            const RiskIcon = riskIcons[item.risk];
            return (
              <div
                key={item.name}
                className="grid grid-cols-3 gap-4 border-b border-border/50 px-6 py-4 transition-colors last:border-0 hover:bg-secondary/30"
              >
                <span className="text-sm font-medium text-foreground">{item.name}</span>
                <span className={`flex items-center justify-center gap-2 text-sm font-medium ${riskColors[item.risk]}`}>
                  <RiskIcon className="h-4 w-4" />
                  {item.risk}
                </span>
                <span className="flex items-center justify-end gap-2 text-sm font-semibold text-primary">
                  <TrendingUp className="h-4 w-4" />
                  {item.accuracy}%
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default DiagnosticSection;
