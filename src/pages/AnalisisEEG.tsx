import { motion } from "framer-motion";
import { Waves, ArrowLeft, Play, Pause, AlertTriangle } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";

const channels = ["Fp1", "Fp2", "F3", "F4", "C3", "C4", "P3", "P4", "O1", "O2"];

const generateEEGData = () => {
  return Array.from({ length: 100 }, (_, i) => {
    const point: Record<string, number> = { t: i };
    channels.forEach((ch) => {
      point[ch] = Math.sin(i * 0.1 + Math.random() * 2) * (30 + Math.random() * 40) + Math.random() * 10 - 5;
    });
    return point;
  });
};

const detectedPatterns = [
  { name: "Ondas Alfa (8-13 Hz)", status: "normal", confidence: 94 },
  { name: "Ondas Beta (13-30 Hz)", status: "normal", confidence: 87 },
  { name: "Ondas Theta (4-8 Hz)", status: "alerta", confidence: 78 },
  { name: "Ondas Delta (0.5-4 Hz)", status: "normal", confidence: 91 },
  { name: "Picos Epileptiformes", status: "crítico", confidence: 65 },
  { name: "Ondas Gamma (>30 Hz)", status: "normal", confidence: 82 },
];

const AnalisisEEG = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [data, setData] = useState(generateEEGData());
  const [activeChannels, setActiveChannels] = useState<string[]>(["Fp1", "Fp2", "F3"]);

  const updateData = useCallback(() => {
    setData(generateEEGData());
  }, []);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(updateData, 800);
    return () => clearInterval(interval);
  }, [isRunning, updateData]);

  const colors = ["hsl(185,100%,50%)", "hsl(200,100%,60%)", "hsl(160,80%,50%)", "hsl(280,80%,60%)", "hsl(45,90%,55%)",
    "hsl(340,80%,55%)", "hsl(120,60%,50%)", "hsl(30,90%,55%)", "hsl(260,70%,60%)", "hsl(0,80%,55%)"];

  return (
    <div className="min-h-screen bg-background font-comfortaa">
      <div className="border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 py-4">
          <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="flex items-center gap-3">
            <div className="neural-glow rounded-lg bg-primary/10 p-2">
              <Waves className="h-5 w-5 text-primary" />
            </div>
            <h1 className="text-lg font-bold text-foreground">Análisis EEG Inteligente</h1>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8 space-y-6">
        {/* Controls */}
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:scale-105"
          >
            {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {isRunning ? "Pausar" : "Iniciar"} Captura
          </button>
          <div className="flex flex-wrap gap-2">
            {channels.map((ch, i) => (
              <button
                key={ch}
                onClick={() => setActiveChannels(prev =>
                  prev.includes(ch) ? prev.filter(c => c !== ch) : [...prev, ch]
                )}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
                  activeChannels.includes(ch)
                    ? "text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
                style={activeChannels.includes(ch) ? { backgroundColor: colors[i] } : {}}
              >
                {ch}
              </button>
            ))}
          </div>
        </div>

        {/* EEG Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="neural-border rounded-xl bg-card p-6"
        >
          <h3 className="mb-4 text-sm font-semibold text-foreground">Señal EEG en Tiempo Real (μV)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(210 30% 18%)" />
                <XAxis dataKey="t" tick={{ fontSize: 10, fill: "hsl(210 15% 55%)" }} />
                <YAxis tick={{ fontSize: 10, fill: "hsl(210 15% 55%)" }} domain={[-80, 80]} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(220 25% 10%)", border: "1px solid hsl(185 100% 50% / 0.2)", borderRadius: 8, fontSize: 12 }} />
                {activeChannels.map((ch) => (
                  <Line
                    key={ch}
                    type="monotone"
                    dataKey={ch}
                    stroke={colors[channels.indexOf(ch)]}
                    strokeWidth={1.5}
                    dot={false}
                    isAnimationActive={false}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Pattern Detection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="neural-border rounded-xl bg-card p-6"
        >
          <h3 className="mb-4 text-sm font-semibold text-foreground">Detección de Patrones por IA</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {detectedPatterns.map((p) => (
              <div key={p.name} className="flex items-center justify-between rounded-lg bg-secondary p-3">
                <div className="flex items-center gap-2">
                  {p.status === "crítico" && <AlertTriangle className="h-4 w-4 text-red-400" />}
                  <div>
                    <p className="text-xs font-medium text-foreground">{p.name}</p>
                    <p className={`text-xs ${
                      p.status === "normal" ? "text-emerald-400" :
                      p.status === "alerta" ? "text-yellow-400" : "text-red-400"
                    }`}>{p.status.toUpperCase()}</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-foreground">{p.confidence}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AnalisisEEG;
