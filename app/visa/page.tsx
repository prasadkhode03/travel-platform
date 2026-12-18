"use client";
import Navbar from "@/components/layout/Navbar";
import { useState } from "react";
import Link from "next/link";
import { visaRules, availablePassports, availableDestinations } from "../data/visaRules";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function VisaPage() {
  const [step, setStep] = useState(1);
  const [passport, setPassport] = useState("");
  const [destination, setDestination] = useState("");
  const [purpose, setPurpose] = useState("Tourism");
  
  // Find the rule based on user input
  const result = visaRules.find(
    (rule) => rule.passport === passport && rule.destination === destination
  );

  // Progress Bar Calculation
  const progress = step === 1 ? 33 : step === 2 ? 66 : 100;

  const resetForm = () => {
    setStep(1);
    setPassport("");
    setDestination("");
    setPurpose("Tourism");
  };

  return (
    <main className="min-h-screen bg-[#FAFBFC] pb-20">
      {/* Navigation */}
      <Navbar />

      <section className="mx-auto max-w-2xl px-6 py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#0F1B2D] md:text-4xl">Visa Eligibility Checker</h1>
          <p className="mt-2 text-[#5A6B7B]">Find out what you need to enter your destination.</p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 h-2 rounded-full mb-8">
          <div 
            className="bg-[#0E7C86] h-2 rounded-full transition-all duration-300" 
            style={{ width: `${progress}%` }}
          />
        </div>

        <Card className="border-[#E4E9EE] shadow-sm">
          <CardContent className="p-8">
            
            {/* STEP 1: Passport */}
            {step === 1 && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-xl font-semibold text-[#0F1B2D]">1. Which passport do you hold?</h2>
                <select
                  value={passport}
                  onChange={(e) => setPassport(e.target.value)}
                  className="flex h-12 w-full rounded-md border border-[#E4E9EE] bg-white px-3 py-2 text-base focus:border-[#0E7C86] focus:outline-none focus:ring-1 focus:ring-[#0E7C86]"
                >
                  <option value="" disabled>Select your nationality...</option>
                  {availablePassports.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
                <Button 
                  onClick={() => setStep(2)} 
                  disabled={!passport}
                  className="w-full bg-[#0E7C86] hover:bg-[#0A646C] mt-4"
                >
                  Next Step
                </Button>
              </div>
            )}

            {/* STEP 2: Destination */}
            {step === 2 && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-xl font-semibold text-[#0F1B2D]">2. Where are you travelling to?</h2>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="flex h-12 w-full rounded-md border border-[#E4E9EE] bg-white px-3 py-2 text-base focus:border-[#0E7C86] focus:outline-none focus:ring-1 focus:ring-[#0E7C86]"
                >
                  <option value="" disabled>Select destination...</option>
                  {availableDestinations.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" onClick={() => setStep(1)} className="w-1/3">Back</Button>
                  <Button 
                    onClick={() => setStep(3)} 
                    disabled={!destination}
                    className="w-2/3 bg-[#0E7C86] hover:bg-[#0A646C]"
                  >
                    Next Step
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 3: Purpose */}
            {step === 3 && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-xl font-semibold text-[#0F1B2D]">3. What is the purpose of your trip?</h2>
                <select
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="flex h-12 w-full rounded-md border border-[#E4E9EE] bg-white px-3 py-2 text-base focus:border-[#0E7C86] focus:outline-none focus:ring-1 focus:ring-[#0E7C86]"
                >
                  <option value="Tourism">Tourism / Holiday</option>
                  <option value="Business">Business</option>
                  <option value="Study">Study</option>
                </select>
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" onClick={() => setStep(2)} className="w-1/3">Back</Button>
                  <Button 
                    onClick={() => setStep(4)} 
                    className="w-2/3 bg-[#0E7C86] hover:bg-[#0A646C]"
                  >
                    Check Requirements
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 4: Result */}
            {step === 4 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-[#0F1B2D]">Your Visa Result</h2>
                  <p className="text-sm text-[#5A6B7B]">Based on: {passport} passport → {destination}</p>
                </div>

                {result ? (
                  <div className="space-y-6">
                    {/* Requirement Status */}
                    <div className="rounded-xl border-2 border-[#0E7C86] bg-[#0E7C86]/5 p-6 text-center">
                      <h3 className="text-lg font-semibold text-[#5A6B7B] mb-2">Requirement:</h3>
                      <p className="text-3xl font-bold text-[#0E7C86]">{result.requirement}</p>
                      <p className="text-sm text-[#0F1B2D] mt-2 font-medium">Max Stay: {result.duration}</p>
                    </div>

                    {/* Documents Checklist */}
                    <div>
                      <h3 className="font-semibold text-[#0F1B2D] mb-3">Required Documents</h3>
                      <ul className="space-y-2 text-sm text-[#0F1B2D]">
                        {result.documents.map((doc, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <span className="text-[#1F9D6B]">✓</span> {doc}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Important Notes */}
                    <div className="rounded-lg bg-[#FFF7ED] p-4 text-sm text-[#9A3412] border border-[#FFEDD5]">
                      <strong>Note:</strong> {result.notes}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-lg font-medium text-[#0F1B2D]">Unable to verify this requirement.</p>
                    <p className="text-sm text-[#5A6B7B] mt-2">We do not have verified data for this route yet. Please check the destination's official embassy website.</p>
                  </div>
                )}

                {/* Footer / Reset */}
                <div className="pt-6 border-t border-[#E4E9EE] flex justify-between items-center">
                  <p className="text-xs text-[#5A6B7B] max-w-[200px]">
                    <strong>Disclaimer:</strong> Always verify with official government sources before booking.
                  </p>
                  <Button variant="outline" onClick={resetForm}>
                    Check Another Route
                  </Button>
                </div>
              </div>
            )}

          </CardContent>
        </Card>
      </section>
    </main>
  );
}