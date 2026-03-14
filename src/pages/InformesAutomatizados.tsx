import { motion } from "framer-motion";
import { FileSearch, ArrowLeft, Download, FileText, Calendar, User, CheckCircle2, Clock, Printer } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const reports = [
  { id: 1, title: "Informe Neurológico Completo", patient: "Paciente #4521", date: "2026-02-28", status: "completado", pages: 12, findings: "Normal" },
  { id: 2, title: "Evaluación EEG", patient: "Paciente #4518", date: "2026-02-27", status: "completado", pages: 8, findings: "Ondas theta anómalas" },
  { id: 3, title: "Análisis de Neuroimagen", patient: "Paciente #4515", date: "2026-02-26", status: "en proceso", pages: 0, findings: "Pendiente" },
  { id: 4, title: "Seguimiento Post-Tratamiento", patient: "Paciente #4510", date: "2026-02-25", status: "completado", pages: 6, findings: "Mejoría significativa" },
  { id: 5, title: "Informe de Emergencia Vascular", patient: "Paciente #4508", date: "2026-02-24", status: "completado", pages: 15, findings: "ACV isquémico confirmado" },
];

const reportSections = [
  "Datos del Paciente",
  "Historia Clínica",
  "Resultados de Pruebas",
  "Neuroimagen",
  "Análisis EEG",
  "Diagnóstico IA",
  "Recomendaciones",
  "Plan de Seguimiento",
];

const InformesAutomatizados = () => {
  const [selectedReport, setSelectedReport] = useState(reports[0]);
  const [generating, setGenerating] = useState(false);
  const [generatedSections, setGeneratedSections] = useState<string[]>([]);

  const generateReport = () => {
    setGenerating(true);
    setGeneratedSections([]);
    reportSections.forEach((section, i) => {
      setTimeout(() => {
        setGeneratedSections(prev => [...prev, section]);
        if (i === reportSections.length - 1) setGenerating(false);
      }, (i + 1) * 600);
    });
  };

  return (
    <div className="min-h-screen bg-background font-comfortaa">
      <div className="border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 py-4">
          <Link to="/" className="text-muted-foreground hover:text-primary transition-colors"><ArrowLeft className="h-5 w-5" /></Link>
          <div className="flex items-center gap-3">
            <div className="neural-glow rounded-lg bg-primary/10 p-2"><FileSearch className="h-5 w-5 text-primary" /></div>
            <h1 className="text-lg font-bold text-foreground">Informes Automatizados</h1>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Report list */}
          <div className="space-y-4">
            <div className="neural-border rounded-xl bg-card p-6">
              <h3 className="mb-4 text-sm font-semibold text-foreground">Informes Recientes</h3>
              <div className="space-y-2">
                {reports.map((r) => (
                  <button key={r.id} onClick={() => setSelectedReport(r)}
                    className={`w-full rounded-lg px-3 py-3 text-left text-xs transition-all hover:bg-secondary ${selectedReport.id === r.id ? "bg-secondary" : ""}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-foreground">{r.title}</span>
                      {r.status === "completado" ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> : <Clock className="h-3.5 w-3.5 text-yellow-400" />}
                    </div>
                    <div className="mt-1 flex items-center gap-3 text-muted-foreground">
                      <span className="flex items-center gap-1"><User className="h-3 w-3" />{r.patient}</span>
                      <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{r.date}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <button onClick={generateReport} disabled={generating}
              className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.02] disabled:opacity-50">
              {generating ? "Generando..." : "Generar Nuevo Informe"}
            </button>
          </div>

          {/* Report preview */}
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="neural-border rounded-xl bg-card p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-foreground">{selectedReport.title}</h3>
                  <p className="text-xs text-muted-foreground">{selectedReport.patient} • {selectedReport.date} • {selectedReport.pages} páginas</p>
                </div>
                <div className="flex gap-2">
                  <button className="flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
                    <Printer className="h-3 w-3" /> Imprimir
                  </button>
                  <button className="flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
                    <Download className="h-3 w-3" /> PDF
                  </button>
                </div>
              </div>

              {/* Report content simulation */}
              <div className="space-y-4 rounded-lg bg-neural-deep p-6">
                <div className="border-b border-border pb-4 text-center">
                  <p className="text-xs text-primary font-bold">SISTEMA NEUROLÓGICO</p>
                  <p className="text-lg font-bold text-foreground mt-1">{selectedReport.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">Fecha: {selectedReport.date} | {selectedReport.patient}</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <h4 className="text-xs font-bold text-primary mb-1">DIAGNÓSTICO IA</h4>
                    <p className="text-xs text-muted-foreground">Hallazgos: {selectedReport.findings}</p>
                    <p className="text-xs text-muted-foreground mt-1">Confianza del modelo: 94.7% | Modelo: NeuroNet-v4</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-primary mb-1">RECOMENDACIONES</h4>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>• Seguimiento a los 3 meses con neuroimagen de control</li>
                      <li>• Evaluación neuropsicológica complementaria</li>
                      <li>• Ajuste farmacológico según protocolo establecido</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Generation progress */}
              {generatedSections.length > 0 && (
                <div className="mt-6">
                  <h4 className="mb-3 text-xs font-semibold text-foreground">Progreso de Generación</h4>
                  <div className="space-y-1.5">
                    {reportSections.map((s) => (
                      <div key={s} className="flex items-center gap-2 text-xs">
                        {generatedSections.includes(s) ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                        ) : generating ? (
                          <div className="h-3.5 w-3.5 rounded-full border border-muted-foreground" />
                        ) : (
                          <div className="h-3.5 w-3.5 rounded-full border border-muted-foreground" />
                        )}
                        <span className={generatedSections.includes(s) ? "text-foreground" : "text-muted-foreground"}>{s}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InformesAutomatizados;
