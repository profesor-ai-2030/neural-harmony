import { motion } from "framer-motion";
import { Activity, Zap } from "lucide-react";
import heroBrain from "@/assets/hero-brain.jpg";

const HeroSection = () => {
  return (
    <section id="inicio" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBrain}
          alt="Red neuronal cerebral con inteligencia artificial"
          className="h-full w-full object-cover opacity-40"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      {/* Animated scan line */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <motion.div
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-primary/30 to-transparent"
          animate={{ x: ["-100%", "400%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-medium text-primary">
            <Activity className="h-3 w-3" />
            Inteligencia Artificial Neurológica
          </div>

          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            <span className="text-foreground">Sistema</span>{" "}
            <span className="neural-text-glow text-primary">Neurológico</span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Plataforma avanzada de análisis neurológico impulsada por inteligencia artificial.
            Diagnóstico preciso, mapeo cerebral y monitoreo en tiempo real.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#analisis"
              className="neural-glow inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3 font-semibold text-primary-foreground transition-all hover:scale-105"
            >
              <Zap className="h-4 w-4" />
              Iniciar Análisis
            </a>
            <a
              href="#diagnostico"
              className="neural-border inline-flex items-center gap-2 rounded-lg bg-secondary px-8 py-3 font-semibold text-secondary-foreground transition-all hover:bg-secondary/80"
            >
              Ver Diagnósticos
            </a>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 gap-6 md:grid-cols-4"
        >
          {[
            { value: "99.7%", label: "Precisión IA" },
            { value: "2.4M", label: "Análisis Realizados" },
            { value: "<0.5s", label: "Tiempo Respuesta" },
            { value: "150+", label: "Patologías Detectables" },
          ].map((stat) => (
            <div key={stat.label} className="neural-border rounded-xl bg-card/50 p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-primary md:text-3xl">{stat.value}</div>
              <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
