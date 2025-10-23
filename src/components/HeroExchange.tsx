import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDownUp } from "lucide-react";

const HeroExchange = () => {
  const [amountFrom, setAmountFrom] = useState("100");
  const [amountTo, setAmountTo] = useState("");
  const [currencyFrom, setCurrencyFrom] = useState("BOB");
  const [currencyTo, setCurrencyTo] = useState("PEN");
  
  const buyRate = 3.70;
  const sellRate = 3.84;

  const handleAmountChange = (value: string) => {
    setAmountFrom(value);
    const numValue = parseFloat(value) || 0;
    const converted = currencyFrom === "BOB" 
      ? (numValue / buyRate).toFixed(2)
      : (numValue * sellRate).toFixed(2);
    setAmountTo(converted);
  };

  const swapCurrencies = () => {
    setCurrencyFrom(currencyTo);
    setCurrencyTo(currencyFrom);
    setAmountFrom(amountTo);
    handleAmountChange(amountTo);
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-background to-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            RAGNAR CAPITAL CASA DE CAMBIO
          </h2>
          <p className="text-lg text-muted-foreground">
            Cambia de forma rápida y segura
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <Card className="shadow-[var(--shadow-card)] animate-scale-in">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Tasas de Cambio</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-around items-center">
                <div className="text-center">
                  <p className="text-secondary font-bold text-lg mb-2">COMPRA</p>
                  <p className="text-4xl font-bold text-secondary">{buyRate.toFixed(2)}</p>
                </div>
                <div className="text-center">
                  <p className="text-primary font-bold text-lg mb-2">VENTA</p>
                  <p className="text-4xl font-bold text-primary">{sellRate.toFixed(2)}</p>
                </div>
              </div>
              
              <div className="pt-6 border-t border-border">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">
                      TIENES {currencyFrom}
                    </label>
                    <Input
                      type="number"
                      value={amountFrom}
                      onChange={(e) => handleAmountChange(e.target.value)}
                      className="text-lg"
                      placeholder="0.00"
                    />
                  </div>

                  <div className="flex justify-center">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={swapCurrencies}
                      className="rounded-full hover:rotate-180 transition-transform duration-300"
                    >
                      <ArrowDownUp className="w-5 h-5" />
                    </Button>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">
                      RECIBES {currencyTo}
                    </label>
                    <Input
                      type="number"
                      value={amountTo}
                      readOnly
                      className="text-lg bg-muted"
                      placeholder="0.00"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-4">
                <Button className="w-full" size="lg">
                  INICIAR UNA OPERACIÓN
                </Button>
                <Button className="w-full" variant="outline" size="lg">
                  CAMBIAR CON UN ASESOR
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <Card className="shadow-[var(--shadow-card)]">
              <CardHeader>
                <CardTitle className="text-xl">Horario de Atención</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="font-semibold">Perú</span>
                  <span className="text-muted-foreground">Lun-Vie 9:00-18:00, Sáb 9:00-13:00</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-semibold">Bolivia</span>
                  <span className="text-muted-foreground">Lun-Vie 8:00-17:00, Sáb 9:00-13:00</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-primary to-primary-hover text-primary-foreground shadow-[var(--shadow-card)]">
              <CardHeader>
                <CardTitle className="text-xl">¿Por qué elegirnos?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✔️</span>
                  <div>
                    <p className="font-semibold">Transferencias seguras</p>
                    <p className="text-sm text-primary-foreground/90">Protegemos tus datos y tu dinero</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✔️</span>
                  <div>
                    <p className="font-semibold">Atención personalizada</p>
                    <p className="text-sm text-primary-foreground/90">Asesores dedicados a tu servicio</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✔️</span>
                  <div>
                    <p className="font-semibold">Tasas competitivas</p>
                    <p className="text-sm text-primary-foreground/90">Las mejores tasas del mercado</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-[var(--shadow-card)]">
              <CardContent className="pt-6">
                <p className="text-center text-sm text-muted-foreground mb-4">
                  ¿Necesitas pagar a tus proveedores del extranjero? 🌍💸
                </p>
                <Button variant="secondary" className="w-full" size="lg">
                  Envía dinero al extranjero
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroExchange;
