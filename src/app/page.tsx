import { CurrencyConverter } from '@/components/currency-converter';
import { RateHistoryChart } from '@/components/rate-history-chart';
import { Landmark } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-background">
      <header className="flex w-full max-w-6xl flex-col items-center justify-center p-8 pt-12 md:pt-16 gap-2">
        <h1 className="text-4xl md:text-5xl font-black text-primary flex items-center gap-3">
            <Landmark className="w-9 h-9 md:w-12 md:h-12" />
            Conversor de Câmbio
        </h1>
        <p className="text-muted-foreground text-center max-w-md">Seu conversor de moedas para Dólar e Real, rápido e confiável.</p>
      </header>
      <main className="flex w-full flex-1 flex-col items-center justify-start p-4 md:p-8">
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2">
              <CurrencyConverter />
            </div>
            <div className="lg:col-span-3">
              <RateHistoryChart />
            </div>
        </div>
      </main>
      <footer className="w-full text-center p-4 md:p-6">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Conversor de Câmbio. Todos os direitos reservados.
        </p>
      </footer>
    </div>
  );
}
