import { motion } from "framer-motion";
import { Cpu, ArrowLeft, Play, CheckCircle2, Clock, Loader2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

const models = [
  { name: "NeuroNet-v4", accuracy: 96.2, cases: "2.4M", speciality: "Neurodegenerativas", status: "activo" },
  { name: "StrokeDetect-AI", accuracy: 94.8, cases: "1.8M", speciality: "Vasculares", status: "activo" },
  { name: "EpileptoScan", accuracy: 92.1, cases: "900K", speciality: "Epilepsia", status: "entrenando" },
  { name: "TumorSegNet", accuracy: 97.5, cases: "1.2M", speciality: "Tumores", status: "activo" },
  { name: "PsychNeural", accuracy: 89.3, cases: "600K", speciality: "Trastornos psiquiátricos", status: "validación" },
];

const performanceData = [
  { metric: "Sensibilidad", value: 96 },
  { metric: "Especificidad", value: 94 },
  { metric: "VPP", value: 92 },
  { metric: "VPN", value: 97 },
  { metric: "AUC-ROC", value: 98 },
  { metric: "F1-Score", value: 95 },
];

const radarData = [
  { subject: "Precisión", A: 96 },
  { subject: "Velocidad", A: 88 },
  { subject: "Generalización", A: 82 },
  { subject: "Robustez", A: 91 },
  { subject: "Interpretabilidad", A: 75 },
  { subject: "Escalabilidad", A: 94 },
];

const RedesNeuronales = () => {
  const [selectedModel, setSelectedModel] = useState(models[0]);
  const [diagnosing, setDiagnosing] = useState(false);
  const [diagResult, setDiagResult] = useState<string | null>(null);

  const runDiagnosis = () => {
    setDiagnosing(true);
    setDiagResult(null);
    setTimeout(() => {
      setDiagnosing(false);
      setDiagResult(`Modelo ${selectedModel.name}: No se detectan anomalías significativas. Confianza: ${selectedModel.accuracy}%. Tiempo de inferencia: ${(Math.random() * 2 + 0.5).toFixed(2)}s.`);
    }, 2500);
  };

  const statusIcon: Record<string, React.ReactNode> = {
    activo: <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />,
    entrenando: <Loader2 className="h-3.5 w-3.5 text-yellow-400 animate-spin" />,
    validación: <Clock className="h-3.5 w-3.5 text-blue-400" />,
  };

  return (
    <div className="min-h-screen bg-background font-comfortaa">
      <div className="border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 py-4">
          <Link to="/" className="text-muted-foreground hover:text-primary transition-colors"><ArrowLeft className="h-5 w-5" /></Link>
          <div className="flex items-center gap-3">
            <div className="neural-glow rounded-lg bg-primary/10 p-2"><Cpu className="h-5 w-5 text-primary" /></div>
            <h1 className="text-lg font-bold text-foreground">Redes Neuronales Profundas</h1>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8 space-y-6">
        {/* Models */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {models.map((m) => (
            <motion.button key={m.name} onClick={() => setSelectedModel(m)}
              whileHover={{ scale: 1.02 }}
              className={`neural-border rounded-xl p-4 text-left transition-all ${selectedModel.name === m.name ? "neural-glow bg-card" : "bg-card/50 hover:bg-card"}`}>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-bold text-foreground">{m.name}</span>
                {statusIcon[m.status]}
              </div>
              <p className="text-[10px] text-muted-foreground">{m.speciality}</p>
              <p className="mt-1 text-lg font-bold text-primary">{m.accuracy}%</p>
              <p className="text-[10px] text-muted-foreground">{m.cases} casos</p>
            </motion.button>
          ))}
        </div>

        {/* Run diagnosis */}
        <div className="neural-border rounded-xl bg-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">Ejecutar Diagnóstico con {selectedModel.name}</h3>
              <p className="text-xs text-muted-foreground">Especialidad: {selectedModel.speciality}</p>
            </div>
            <button onClick={runDiagnosis} disabled={diagnosing}
              className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:scale-105 disabled:opacity-50">
              {diagnosing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
              {diagnosing ? "Procesando..." : "Ejecutar"}
            </button>
          </div>
          {diagResult && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-lg bg-emerald-500/10 p-4 text-sm text-emerald-400">
              {diagResult}
            </motion.div>
          )}
        </div>

        {/* Charts */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="neural-border rounded-xl bg-card p-6">
            <h3 className="mb-4 text-sm font-semibold text-foreground">Métricas de Rendimiento</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(210 30% 18%)" />
                  <XAxis dataKey="metric" tick={{ fontSize: 10, fill: "hsl(210 15% 55%)" }} />
                  <YAxis domain={[80, 100]} tick={{ fontSize: 10, fill: "hsl(210 15% 55%)" }} />
                  <Tooltip contentStyle={{ backgroundColor: "hsl(220 25% 10%)", border: "1px solid hsl(185 100% 50% / 0.2)", borderRadius: 8, fontSize: 12 }} />
                  <Bar dataKey="value" fill="hsl(185 100% 50%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="neural-border rounded-xl bg-card p-6">
            <h3 className="mb-4 text-sm font-semibold text-foreground">Evaluación del Modelo</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="hsl(210 30% 18%)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "hsl(210 15% 55%)" }} />
                  <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar dataKey="A" stroke="hsl(185 100% 50%)" fill="hsl(185 100% 50% / 0.2)" strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RedesNeuronales;
