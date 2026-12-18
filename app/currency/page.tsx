"use client";
import Navbar from "@/components/layout/Navbar";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const currencyNames = {
  USD: "US Dollar", EUR: "Euro", GBP: "British Pound", JPY: "Japanese Yen",
  AUD: "Australian Dollar", CAD: "Canadian Dollar", INR: "Indian Rupee", BRL: "Brazilian Real"
};

export default function CurrencyPage() {
  const [amount, setAmount] = useState<string>("100");
  const [fromCurrency, setFromCurrency] = useState<string>("USD");
  const [toCurrency, setToCurrency] = useState<string>("EUR");
  
  const [rates, setRates] = useState<Record<string, number> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>("");
  const [error, setError] = useState<string | null>(null); // New error state

  useEffect(() => {
    async function fetchRates() {
      try {
        setError(null);
        // UPDATED URL: using the new .dev domain
        const response = await fetch("https://api.frankfurter.dev/v1/latest?base=USD");
        
        if (!response.ok) {
          throw new Error("Failed to connect to the exchange rate service.");
        }

        const data = await response.json();
        
        // Ensure we have rates
        if (!data.rates) {
            throw new Error("Invalid data received from API.");
        }

        setRates({ ...data.rates, USD: 1 });
        setLastUpdated(data.date);
      } catch (err: any) {
        console.error("Fetch error:", err);
        setError("Could not fetch live rates. Showing fallback data. (An extension might be blocking the request)");
        // Fallback rates so the app remains usable
        setRates({ USD: 1, EUR: 0.92, GBP: 0.79, JPY: 150.50, AUD: 1.52, CAD: 1.35, INR: 83.12, BRL: 4.98 });
        setLastUpdated("Fallback Data");
      } finally {
        setIsLoading(false);
      }
    }
    fetchRates();
  }, []);

  const calculateConversion = () => {
    if (!rates) return "...";
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount)) return "0.00";
    
    const amountInUSD = numAmount / (rates[fromCurrency] || 1);
    const finalAmount = amountInUSD * (rates[toCurrency] || 1);
    
    return finalAmount.toFixed(2);
  };

  const handleSwap = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };

  return (
    <main className="min-h-screen bg-[#FAFBFC] pb-20">
      <Navbar />

      <section className="mx-auto max-w-3xl px-6 py-12 text-center">
        <h1 className="text-3xl font-bold text-[#0F1B2D] md:text-4xl">
          Currency Converter
        </h1>
        <p className="mt-4 text-lg text-[#5A6B7B]">
          Check the latest exchange rates before you travel.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-6">
        <Card className="border-[#E4E9EE] shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl text-[#0F1B2D]">Convert Money</CardTitle>
            <CardDescription className="text-[#5A6B7B]">
              {isLoading 
                ? "Fetching latest rates..." 
                : error 
                  ? <span className="text-red-500 font-medium">{error}</span>
                  : `Live Mid-market rate. Last updated: ${lastUpdated}`}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="w-full">
                <label className="block text-sm font-medium text-[#5A6B7B] mb-2">Amount</label>
                <Input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="h-14 text-lg font-semibold"
                  placeholder="Enter amount"
                  disabled={isLoading}
                />
              </div>
              <div className="w-full">
                <label className="block text-sm font-medium text-[#5A6B7B] mb-2">From</label>
                <select
                  value={fromCurrency}
                  onChange={(e) => setFromCurrency(e.target.value)}
                  className="flex h-14 w-full rounded-md border border-[#E4E9EE] bg-white px-3 py-2 text-lg font-medium focus:border-[#0E7C86] focus:outline-none focus:ring-1 focus:ring-[#0E7C86]"
                  disabled={isLoading}
                >
                  {Object.entries(currencyNames).map(([code, name]) => (
                    <option key={code} value={code}>{code} - {name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-center -my-2 relative z-10">
              <button
                onClick={handleSwap}
                disabled={isLoading}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0E7C86] text-white shadow-md hover:bg-[#0A646C] transition-transform active:scale-95 disabled:opacity-50"
                title="Swap Currencies"
              >
                ↓↑
              </button>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="w-full">
                <label className="block text-sm font-medium text-[#5A6B7B] mb-2">Converted Amount</label>
                <div className="flex h-14 w-full items-center rounded-md border border-[#E4E9EE] bg-gray-50 px-3 text-2xl font-bold text-[#0F1B2D]">
                  {isLoading ? "..." : calculateConversion()}
                </div>
              </div>
              <div className="w-full">
                <label className="block text-sm font-medium text-[#5A6B7B] mb-2">To</label>
                <select
                  value={toCurrency}
                  onChange={(e) => setToCurrency(e.target.value)}
                  className="flex h-14 w-full rounded-md border border-[#E4E9EE] bg-white px-3 py-2 text-lg font-medium focus:border-[#0E7C86] focus:outline-none focus:ring-1 focus:ring-[#0E7C86]"
                  disabled={isLoading}
                >
                  {Object.entries(currencyNames).map(([code, name]) => (
                    <option key={code} value={code}>{code} - {name}</option>
                  ))}
                </select>
              </div>
            </div>

          </CardContent>
        </Card>
      </section>
    </main>
  );
}