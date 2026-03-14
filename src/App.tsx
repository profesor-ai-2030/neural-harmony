import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import MapeoCerebral from "./pages/MapeoCerebral";
import AnalisisEEG from "./pages/AnalisisEEG";
import Neuroimagen from "./pages/Neuroimagen";
import RedesNeuronales from "./pages/RedesNeuronales";
import MonitoreoTiempoReal from "./pages/MonitoreoTiempoReal";
import InformesAutomatizados from "./pages/InformesAutomatizados";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/mapeo-cerebral" element={<MapeoCerebral />} />
          <Route path="/analisis-eeg" element={<AnalisisEEG />} />
          <Route path="/neuroimagen" element={<Neuroimagen />} />
          <Route path="/redes-neuronales" element={<RedesNeuronales />} />
          <Route path="/monitoreo" element={<MonitoreoTiempoReal />} />
          <Route path="/informes" element={<InformesAutomatizados />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
