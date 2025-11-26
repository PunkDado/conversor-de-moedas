
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ArrowRightLeft } from "lucide-react";

const EXCHANGE_RATE_USD_BRL = 5.25;

export function CurrencyConverter() {
  const [currency1, setCurrency1] = useState<'USD' | 'BRL'>('USD');
  const [currency2, setCurrency2] = useState<'USD' | 'BRL'>('BRL');
  const [amount1, setAmount1] = useState('100');
  const [amount2, setAmount2] = useState((100 * EXCHANGE_RATE_USD_BRL).toFixed(2));

  const handleAmount1Change = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setAmount1(value);
    const numValue = parseFloat(value);
    if (value === '' || isNaN(numValue)) {
        setAmount2('');
        return;
    }
    const rate = currency1 === 'USD' ? EXCHANGE_RATE_USD_BRL : 1 / EXCHANGE_RATE_USD_BRL;
    setAmount2((numValue * rate).toFixed(2));
  }

  const handleAmount2Change = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setAmount2(value);
    const numValue = parseFloat(value);
    if (value === '' || isNaN(numValue)) {
        setAmount1('');
        return;
    }
    const rate = currency1 === 'USD' ? 1 / EXCHANGE_RATE_USD_BRL : EXCHANGE_RATE_USD_BRL;
    setAmount1((numValue * rate).toFixed(2));
  }

  const handleSwap = () => {
    setCurrency1(currency2);
    setCurrency2(currency1);
    setAmount1(amount2);
    setAmount2(amount1);
  }

  const resultIsBrl = currency2 === 'BRL';

  return (
    <Card className="w-full shadow-lg h-full">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Conversor de Moedas</CardTitle>
        <CardDescription>
          Selecione os valores para conversão.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col justify-between">
        <div className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="from-amount" className="font-semibold">{currency1}</Label>
            <Input 
              id="from-amount" 
              type="number" 
              placeholder="0.00" 
              value={amount1}
              onChange={handleAmount1Change} 
              className="text-2xl h-14"
              aria-label={`Valor em ${currency1}`}
            />
          </div>
          
          <div className="flex items-center justify-center my-2">
            <Button variant="outline" size="icon" onClick={handleSwap} aria-label="Trocar moedas" className="rounded-full z-10 bg-card hover:bg-muted">
              <ArrowRightLeft className="h-5 w-5 text-primary" />
            </Button>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="to-amount" className="font-semibold">{currency2}</Label>
            <Input 
              id="to-amount"
              type="number"
              placeholder="0.00"
              value={amount2}
              onChange={handleAmount2Change}
              aria-label={`Valor em ${currency2}`}
              className={`text-2xl h-14 font-bold transition-colors ${resultIsBrl ? 'bg-accent/40 text-accent-foreground border-accent/60 focus-visible:ring-accent' : ''}`}
            />
          </div>
          
          <div className="text-center text-sm text-muted-foreground pt-6">
            <p>Taxa de câmbio de mercado:</p>
            <p className="font-bold text-lg text-foreground">1 USD ≈ {EXCHANGE_RATE_USD_BRL.toFixed(2)} BRL</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
