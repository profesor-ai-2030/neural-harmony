import { motion } from "framer-motion";
import { ScanLine, ArrowLeft, Sliders, Download } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const scans = [
  { id: 1, type: "MRI T1", region: "Cerebro completo", date: "2026-02-28", findings: "Sin hallazgos patológicos", status: "normal" },
  { id: 2, type: "MRI T2 FLAIR", region: "Sustancia blanca", date: "2026-02-27", findings: "Hiperintensidades periventriculares leves", status: "alerta" },
  { id: 3, type: "TC sin contraste", region: "Fosa posterior", date: "2026-02-25", findings: "Normal", status: "normal" },
  { id: 4, type: "MRI Difusión", region: "Hemisferio izquierdo", date: "2026-02-24", findings: "Restricción de difusión en territorio de ACM", status: "crítico" },
  { id: 5, type: "Angio-RM", region: "Polígono de Willis", date: "2026-02-22", findings: "Estenosis leve en arteria carótida interna derecha", status: "alerta" },
];

const segmentationLayers = [
  { name: "Materia Gris", color: "bg-slate-400", active: true },
  { name: "Materia Blanca", color: "bg-white", active: true },
  { name: "LCR", color: "bg-blue-400", active: false },
  { name: "Lesiones", color: "bg-red-500", active: false },
  { name: "Vasos", color: "bg-rose-400", active: false },
];

const Neuroimagen = () => {
  const [selectedScan, setSelectedScan] = useState(scans[0]);
  const [layers, setLayers] = useState(segmentationLayers);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);

  const toggleLayer = (name: string) => {
    setLayers(prev => prev.map(l => l.name === name ? { ...l, active: !l.active } : l));
  };

  return (
    <div className="min-h-screen bg-background font-comfortaa">
      <div className="border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 py-4">
          <Link to="/" className="text-muted-foreground hover:text-primary transition-colors"><ArrowLeft className="h-5 w-5" /></Link>
          <div className="flex items-center gap-3">
            <div className="neural-glow rounded-lg bg-primary/10 p-2"><ScanLine className="h-5 w-5 text-primary" /></div>
            <h1 className="text-lg font-bold text-foreground">Neuroimagen Avanzada</h1>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Viewer */}
          <div className="lg:col-span-2 space-y-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="neural-border rounded-xl bg-card p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-foreground">{selectedScan.type} — {selectedScan.region}</h3>
                <button className="flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
                  <Download className="h-3 w-3" /> Exportar DICOM
                </button>
              </div>
              <div
                className="relative aspect-square w-full rounded-lg bg-neural-deep overflow-hidden"
                style={{ filter: `brightness(${brightness}%) contrast(${contrast}%)` }}
              >
                {/* Simulated brain scan */}
                <svg viewBox="0 0 200 200" className="h-full w-full">
                  <defs>
                    <radialGradient id="brain">
                      <stop offset="0%" stopColor="hsl(0 0% 70%)" />
                      <stop offset="60%" stopColor="hsl(0 0% 40%)" />
                      <stop offset="100%" stopColor="hsl(0 0% 10%)" />
                    </radialGradient>
                  </defs>
                  <ellipse cx="100" cy="95" rx="70" ry="75" fill="url(#brain)" opacity="0.8" />
                  {/* Ventricles */}
                  <ellipse cx="85" cy="85" rx="8" ry="20" fill="hsl(0 0% 15%)" />
                  <ellipse cx="115" cy="85" rx="8" ry="20" fill="hsl(0 0% 15%)" />
                  {/* Sulci */}
                  <path d="M60 50 Q80 45 100 50 Q120 55 140 50" fill="none" stroke="hsl(0 0% 30%)" strokeWidth="1" />
                  <path d="M55 70 Q80 65 100 70 Q120 75 145 70" fill="none" stroke="hsl(0 0% 30%)" strokeWidth="1" />
                  {layers.find(l => l.name === "Lesiones")?.active && (
                    <circle cx="130" cy="70" r="8" fill="hsl(0 84% 60% / 0.6)" className="animate-pulse" />
                  )}
                  {layers.find(l => l.name === "Vasos")?.active && (
                    <>
                      <path d="M100 30 Q95 60 85 90 Q80 110 75 140" fill="none" stroke="hsl(0 70% 50% / 0.5)" strokeWidth="1.5" />
                      <path d="M100 30 Q105 60 115 90 Q120 110 125 140" fill="none" stroke="hsl(0 70% 50% / 0.5)" strokeWidth="1.5" />
                    </>
                  )}
                </svg>

                {/* Crosshair */}
                <div className="pointer-events-none absolute inset-0">
                  <div className="absolute left-1/2 top-0 h-full w-px bg-primary/30" />
                  <div className="absolute left-0 top-1/2 h-px w-full bg-primary/30" />
                </div>
              </div>

              {/* Image controls */}
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground"><Sliders className="mr-1 inline h-3 w-3" />Brillo: {brightness}%</label>
                  <input type="range" min="50" max="150" value={brightness} onChange={(e) => setBrightness(Number(e.target.value))}
                    className="w-full accent-primary" />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground"><Sliders className="mr-1 inline h-3 w-3" />Contraste: {contrast}%</label>
                  <input type="range" min="50" max="150" value={contrast} onChange={(e) => setContrast(Number(e.target.value))}
                    className="w-full accent-primary" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Side panel */}
          <div className="space-y-4">
            {/* Segmentation layers */}
            <div className="neural-border rounded-xl bg-card p-6">
              <h3 className="mb-3 text-sm font-semibold text-foreground">Capas de Segmentación IA</h3>
              <div className="space-y-2">
                {layers.map((l) => (
                  <button key={l.name} onClick={() => toggleLayer(l.name)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-xs transition-all ${l.active ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary/50"}`}>
                    <span className={`h-3 w-3 rounded-sm ${l.color} ${!l.active ? "opacity-30" : ""}`} />
                    {l.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Scan list */}
            <div className="neural-border rounded-xl bg-card p-6">
              <h3 className="mb-3 text-sm font-semibold text-foreground">Estudios Recientes</h3>
              <div className="space-y-2">
                {scans.map((s) => (
                  <button key={s.id} onClick={() => setSelectedScan(s)}
                    className={`w-full rounded-lg px-3 py-2 text-left text-xs transition-all hover:bg-secondary ${selectedScan.id === s.id ? "bg-secondary" : ""}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-foreground">{s.type}</span>
                      <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                        s.status === "normal" ? "bg-emerald-500/20 text-emerald-400" :
                        s.status === "alerta" ? "bg-yellow-500/20 text-yellow-400" : "bg-red-500/20 text-red-400"
                      }`}>{s.status}</span>
                    </div>
                    <p className="mt-0.5 text-muted-foreground">{s.findings}</p>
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

export default Neuroimagen;
