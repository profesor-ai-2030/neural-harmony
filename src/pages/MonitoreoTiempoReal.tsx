import { motion } from "framer-motion";
import { Activity, ArrowLeft, Bell, AlertTriangle, Heart, Thermometer, Zap } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, AreaChart, Area } from "recharts";

const generateVitals = () => ({
  heartRate: Math.floor(65 + Math.random() * 25),
  brainTemp: (36.5 + Math.random() * 1.5).toFixed(1),
  icp: Math.floor(8 + Math.random() * 12),
  spo2: Math.floor(94 + Math.random() * 6),
  neuralActivity: Math.floor(60 + Math.random() * 35),
});

const MonitoreoTiempoReal = () => {
  const [vitals, setVitals] = useState(generateVitals());
  const [history, setHistory] = useState<Array<Record<string, number>>>([]);
  const [alerts, setAlerts] = useState<Array<{ time: string; msg: string; level: string }>>([
    { time: "14:32", msg: "Pico de actividad neural detectado en lóbulo temporal", level: "alerta" },
    { time: "14:15", msg: "Presión intracraneal estabilizada", level: "info" },
    { time: "13:58", msg: "Elevación de ICP por encima de umbral", level: "crítico" },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newVitals = generateVitals();
      setVitals(newVitals);
      setHistory(prev => {
        const next = [...prev, { t: prev.length, hr: newVitals.heartRate, icp: newVitals.icp, na: newVitals.neuralActivity }];
        return next.slice(-50);
      });
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const vitalCards = [
    { label: "Frecuencia Cardíaca", value: `${vitals.heartRate} bpm`, icon: Heart, color: "text-red-400", warn: vitals.heartRate > 85 },
    { label: "Temperatura Cerebral", value: `${vitals.brainTemp}°C`, icon: Thermometer, color: "text-orange-400", warn: Number(vitals.brainTemp) > 37.5 },
    { label: "Presión Intracraneal", value: `${vitals.icp} mmHg`, icon: Activity, color: "text-primary", warn: vitals.icp > 15 },
    { label: "SpO₂", value: `${vitals.spo2}%`, icon: Zap, color: "text-emerald-400", warn: vitals.spo2 < 96 },
    { label: "Actividad Neural", value: `${vitals.neuralActivity}%`, icon: Activity, color: "text-accent", warn: false },
  ];

  return (
    <div className="min-h-screen bg-background font-comfortaa">
      <div className="border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 py-4">
          <Link to="/" className="text-muted-foreground hover:text-primary transition-colors"><ArrowLeft className="h-5 w-5" /></Link>
          <div className="flex items-center gap-3">
            <div className="neural-glow rounded-lg bg-primary/10 p-2"><Activity className="h-5 w-5 text-primary" /></div>
            <h1 className="text-lg font-bold text-foreground">Monitoreo en Tiempo Real</h1>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span className="text-xs text-emerald-400">EN VIVO</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8 space-y-6">
        {/* Vital cards */}
        <div className="grid gap-3 grid-cols-2 lg:grid-cols-5">
          {vitalCards.map((v) => (
            <motion.div key={v.label} className={`neural-border rounded-xl bg-card p-4 ${v.warn ? "border-red-500/50" : ""}`}
              animate={v.warn ? { borderColor: ["hsl(0 84% 60% / 0.5)", "hsl(0 84% 60% / 0.2)", "hsl(0 84% 60% / 0.5)"] } : {}}
              transition={{ repeat: Infinity, duration: 1.5 }}>
              <v.icon className={`mb-2 h-4 w-4 ${v.color}`} />
              <p className="text-[10px] text-muted-foreground">{v.label}</p>
              <p className="text-lg font-bold text-foreground">{v.value}</p>
              {v.warn && <span className="text-[10px] text-red-400">⚠ Fuera de rango</span>}
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="neural-border rounded-xl bg-card p-6">
            <h3 className="mb-4 text-sm font-semibold text-foreground">Frecuencia Cardíaca & ICP</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={history}>
                  <XAxis dataKey="t" hide />
                  <YAxis hide />
                  <Line type="monotone" dataKey="hr" stroke="hsl(0 84% 60%)" strokeWidth={2} dot={false} isAnimationActive={false} />
                  <Line type="monotone" dataKey="icp" stroke="hsl(185 100% 50%)" strokeWidth={2} dot={false} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="neural-border rounded-xl bg-card p-6">
            <h3 className="mb-4 text-sm font-semibold text-foreground">Actividad Neural</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={history}>
                  <XAxis dataKey="t" hide />
                  <YAxis hide />
                  <Area type="monotone" dataKey="na" stroke="hsl(200 100% 60%)" fill="hsl(200 100% 60% / 0.15)" strokeWidth={2} isAnimationActive={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Alerts */}
        <div className="neural-border rounded-xl bg-card p-6">
          <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground"><Bell className="h-4 w-4 text-primary" /> Alertas Recientes</h3>
          <div className="space-y-2">
            {alerts.map((a, i) => (
              <div key={i} className={`flex items-start gap-3 rounded-lg p-3 text-xs ${
                a.level === "crítico" ? "bg-red-500/10" : a.level === "alerta" ? "bg-yellow-500/10" : "bg-secondary"
              }`}>
                {a.level === "crítico" ? <AlertTriangle className="h-4 w-4 text-red-400 shrink-0" /> :
                 a.level === "alerta" ? <AlertTriangle className="h-4 w-4 text-yellow-400 shrink-0" /> :
                 <Bell className="h-4 w-4 text-muted-foreground shrink-0" />}
                <div>
                  <span className="text-muted-foreground">{a.time}</span>
                  <p className="text-foreground">{a.msg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonitoreoTiempoReal;
