import { motion } from "framer-motion";
import { Brain, ArrowLeft, RotateCcw, ZoomIn, ZoomOut, Layers } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const brainRegions = [
  { name: "Lóbulo Frontal", status: "normal", activity: 78, x: 30, y: 20, description: "Control ejecutivo, planificación y toma de decisiones." },
  { name: "Lóbulo Parietal", status: "normal", activity: 85, x: 60, y: 25, description: "Procesamiento sensorial y orientación espacial." },
  { name: "Lóbulo Temporal", status: "alerta", activity: 62, x: 20, y: 55, description: "Audición, memoria y reconocimiento facial." },
  { name: "Lóbulo Occipital", status: "normal", activity: 91, x: 75, y: 45, description: "Procesamiento visual primario y secundario." },
  { name: "Cerebelo", status: "normal", activity: 88, x: 70, y: 70, description: "Coordinación motora y equilibrio." },
  { name: "Tronco Encefálico", status: "crítico", activity: 45, x: 50, y: 75, description: "Funciones vitales: respiración, ritmo cardíaco." },
  { name: "Hipocampo", status: "alerta", activity: 56, x: 40, y: 50, description: "Formación de memorias y navegación espacial." },
  { name: "Amígdala", status: "normal", activity: 72, x: 35, y: 60, description: "Procesamiento emocional y respuesta al miedo." },
];

const statusColor: Record<string, string> = {
  normal: "bg-emerald-500",
  alerta: "bg-yellow-500",
  crítico: "bg-red-500",
};

const MapeoCerebral = () => {
  const [selectedRegion, setSelectedRegion] = useState<typeof brainRegions[0] | null>(null);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [layer, setLayer] = useState<"cortical" | "subcortical" | "vascular">("cortical");

  return (
    <div className="min-h-screen bg-background font-comfortaa">
      <div className="border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 py-4">
          <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="flex items-center gap-3">
            <div className="neural-glow rounded-lg bg-primary/10 p-2">
              <Brain className="h-5 w-5 text-primary" />
            </div>
            <h1 className="text-lg font-bold text-foreground">Mapeo Cerebral 3D</h1>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Brain visualization */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="neural-border rounded-xl bg-card p-6"
            >
              {/* Controls */}
              <div className="mb-4 flex items-center justify-between">
                <div className="flex gap-2">
                  {(["cortical", "subcortical", "vascular"] as const).map((l) => (
                    <button
                      key={l}
                      onClick={() => setLayer(l)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                        layer === l ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {l.charAt(0).toUpperCase() + l.slice(1)}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setZoom(Math.min(zoom + 0.2, 2))} className="rounded-lg bg-secondary p-2 text-muted-foreground hover:text-foreground transition-colors">
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <button onClick={() => setZoom(Math.max(zoom - 0.2, 0.6))} className="rounded-lg bg-secondary p-2 text-muted-foreground hover:text-foreground transition-colors">
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <button onClick={() => setRotation(rotation + 90)} className="rounded-lg bg-secondary p-2 text-muted-foreground hover:text-foreground transition-colors">
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Brain map */}
              <div
                className="relative aspect-square w-full overflow-hidden rounded-lg bg-neural-deep"
                style={{ transform: `scale(${zoom}) rotate(${rotation}deg)`, transition: "transform 0.5s ease" }}
              >
                {/* Neural grid background */}
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: `radial-gradient(circle, hsl(var(--primary) / 0.3) 1px, transparent 1px)`,
                  backgroundSize: "20px 20px"
                }} />

                {/* Brain outline SVG */}
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
                  <ellipse cx="50" cy="45" rx="38" ry="40" fill="none" stroke="hsl(185 100% 50% / 0.3)" strokeWidth="0.5" />
                  <ellipse cx="50" cy="45" rx="30" ry="32" fill="none" stroke="hsl(185 100% 50% / 0.15)" strokeWidth="0.3" />
                  {layer === "vascular" && (
                    <>
                      <path d="M50 10 Q45 30 35 45 Q30 55 25 70" fill="none" stroke="hsl(0 84% 60% / 0.5)" strokeWidth="0.4" />
                      <path d="M50 10 Q55 30 65 45 Q70 55 75 70" fill="none" stroke="hsl(0 84% 60% / 0.5)" strokeWidth="0.4" />
                      <path d="M35 45 Q40 50 50 55 Q60 50 65 45" fill="none" stroke="hsl(0 84% 60% / 0.3)" strokeWidth="0.3" />
                    </>
                  )}
                </svg>

                {/* Region markers */}
                {brainRegions.map((region) => (
                  <button
                    key={region.name}
                    onClick={() => setSelectedRegion(region)}
                    className="absolute group"
                    style={{ left: `${region.x}%`, top: `${region.y}%`, transform: `rotate(-${rotation}deg)` }}
                  >
                    <span className={`block h-3 w-3 rounded-full ${statusColor[region.status]} animate-pulse`} />
                    <span className="absolute left-4 top-0 hidden whitespace-nowrap rounded bg-card px-2 py-1 text-xs text-foreground shadow-lg group-hover:block neural-border">
                      {region.name}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-6 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Normal</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-yellow-500" /> Alerta</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-red-500" /> Crítico</span>
              </div>
            </motion.div>
          </div>

          {/* Region details panel */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="neural-border rounded-xl bg-card p-6"
            >
              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
                <Layers className="h-4 w-4 text-primary" /> Detalle de Región
              </h3>
              {selectedRegion ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-lg font-bold text-foreground">{selectedRegion.name}</p>
                    <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                      selectedRegion.status === "normal" ? "bg-emerald-500/20 text-emerald-400" :
                      selectedRegion.status === "alerta" ? "bg-yellow-500/20 text-yellow-400" :
                      "bg-red-500/20 text-red-400"
                    }`}>
                      {selectedRegion.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{selectedRegion.description}</p>
                  <div>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-muted-foreground">Actividad Neural</span>
                      <span className="text-foreground font-medium">{selectedRegion.activity}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-secondary">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${selectedRegion.activity}%` }}
                        className="h-full rounded-full bg-primary"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Seleccione una región en el mapa para ver los detalles.</p>
              )}
            </motion.div>

            {/* All regions list */}
            <div className="neural-border rounded-xl bg-card p-6">
              <h3 className="mb-3 text-sm font-semibold text-foreground">Todas las Regiones</h3>
              <div className="space-y-2">
                {brainRegions.map((r) => (
                  <button
                    key={r.name}
                    onClick={() => setSelectedRegion(r)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-all hover:bg-secondary ${
                      selectedRegion?.name === r.name ? "bg-secondary" : ""
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${statusColor[r.status]}`} />
                      <span className="text-foreground">{r.name}</span>
                    </span>
                    <span className="text-muted-foreground">{r.activity}%</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapeoCerebral;
