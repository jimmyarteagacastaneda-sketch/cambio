import { Button } from "@/components/ui/button";
import { ArrowRightLeft } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <ArrowRightLeft className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">RAGNAR CAPITAL</h1>
              <p className="text-xs text-muted-foreground">Casa de Cambio</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <a href="#inicio" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Inicio
            </a>
            <a href="#nosotros" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Nosotros
            </a>
            <a href="#contacto" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Contacto
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              Iniciar Sesión
            </Button>
            <Button size="sm" className="hidden sm:flex">
              Registrarse
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
