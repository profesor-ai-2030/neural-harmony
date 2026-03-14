import { Brain } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-neural-deep py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 flex items-center justify-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2">
            <Brain className="h-5 w-5 text-primary" />
          </div>
          <span className="text-lg font-bold text-foreground">Sistema Neurológico</span>
        </div>

        <div className="space-y-2 text-center text-sm text-muted-foreground">
          <p>© 2026 | Creado por Profesor Bill Papas</p>
          <p>© 2026 | Todos los Derechos Reservados</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
