"use client";
import Navbar from "@/components/layout/Navbar";
import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SafetyPage() {
  const [selectedCountry, setSelectedCountry] = useState("Japan");

  // Emergency Data
  const emergencyData = {
    Japan: {
      general: "110",
      ambulance: "119",
      police: "110",
      embassy: "+81 3-3224-5000 (US Embassy)",
      hospital: "St. Luke's International Hospital",
      tips: [
        "Japan is generally very safe, but keep your passport with you at all times.",
        "The emergency number 110 connects to police. 119 connects to fire and ambulance.",
        "Don't hand your passport to anyone except official police or immigration."
      ]
    },
    France: {
      general: "112",
      ambulance: "15 (SAMU)",
      police: "17",
      embassy: "+33 1 43 12 22 22 (US Embassy)",
      hospital: "American Hospital of Paris",
      tips: [
        "112 is the general European emergency number.",
        "Pickpocketing is common in tourist areas like the Eiffel Tower and the Metro.",
        "Always validate your train/metro tickets or you may face a fine."
      ]
    },
    India: {
      general: "112",
      ambulance: "102",
      police: "100",
      embassy: "+91 11 2419 8000 (US Embassy)",
      hospital: "AIIMS Delhi",
      tips: [
        "112 is the all-in-one national emergency number in India.",
        "Avoid drinking tap water; stick to bottled water.",
        "Be cautious of aggressive street vendors and taxi drivers who don't use the meter."
      ]
    }
  };

  const currentData = emergencyData[selectedCountry as keyof typeof emergencyData];
  const countries = ["Japan", "France", "India"];

  return (
    <main className="min-h-screen bg-[#FAFBFC] pb-20">
      {/* Navigation */}
      <Navbar />

      {/* Header */}
      <section className="mx-auto max-w-4xl px-6 py-12 text-center">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600 mb-4">
          <span className="text-3xl">⚠️</span>
        </div>
        <h1 className="text-3xl font-bold text-[#0F1B2D] md:text-4xl">
          Safety & Emergency
        </h1>
        <p className="mt-4 text-lg text-[#5A6B7B]">
          Quick access to essential emergency numbers and safety tips.
        </p>
      </section>

      {/* Country Selector */}
      <section className="mx-auto max-w-4xl px-6 mb-8 flex justify-center gap-2">
        {countries.map((country) => (
          <Button
            key={country}
            variant={selectedCountry === country ? "default" : "outline"}
            onClick={() => setSelectedCountry(country)}
            className={selectedCountry === country ? "bg-[#0F1B2D] hover:bg-gray-800 text-white" : ""}
          >
            {country}
          </Button>
        ))}
      </section>

      {/* Emergency Numbers Grid */}
      <section className="mx-auto max-w-4xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          
          {/* Police */}
          <Card className="border-red-100 bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="text-center pb-2">
              <span className="text-3xl mb-2 block">🚓</span>
              <CardTitle className="text-lg text-[#0F1B2D]">Police</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <a href={`tel:${currentData.police}`} className="text-4xl font-bold text-[#D64545] hover:underline">
                {currentData.police}
              </a>
              <p className="text-xs text-[#5A6B7B] mt-2">Tap to call</p>
            </CardContent>
          </Card>

          {/* Ambulance */}
          <Card className="border-red-100 bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="text-center pb-2">
              <span className="text-3xl mb-2 block">🚑</span>
              <CardTitle className="text-lg text-[#0F1B2D]">Ambulance</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <a href={`tel:${currentData.ambulance.split(' ')[0]}`} className="text-4xl font-bold text-[#D64545] hover:underline">
                {currentData.ambulance}
              </a>
              <p className="text-xs text-[#5A6B7B] mt-2">Tap to call</p>
            </CardContent>
          </Card>

          {/* General */}
          <Card className="border-red-100 bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="text-center pb-2">
              <span className="text-3xl mb-2 block">🆘</span>
              <CardTitle className="text-lg text-[#0F1B2D]">General Emergency</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <a href={`tel:${currentData.general}`} className="text-4xl font-bold text-[#D64545] hover:underline">
                {currentData.general}
              </a>
              <p className="text-xs text-[#5A6B7B] mt-2">Tap to call</p>
            </CardContent>
          </Card>
        </div>

        {/* Embassy & Hospital Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="border-[#E4E9EE]">
            <CardHeader>
              <CardTitle className="text-lg text-[#0F1B2D]">Embassy / Consulate</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-medium text-[#0E7C86] text-lg">{currentData.embassy}</p>
              <p className="text-sm text-[#5A6B7B] mt-1">Contact your home country's embassy for lost passports or legal issues.</p>
            </CardContent>
          </Card>
          
          <Card className="border-[#E4E9EE]">
            <CardHeader>
              <CardTitle className="text-lg text-[#0F1B2D]">Major Hospital</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-medium text-[#0E7C86] text-lg">{currentData.hospital}</p>
              <Link href="/essentials">
                <Button variant="link" className="text-[#0E7C86] px-0">Find on Essentials Map →</Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Safety Tips */}
        <Card className="border-[#E4E9EE] bg-[#FFF7ED]">
          <CardHeader>
            <CardTitle className="text-lg text-[#9A3412]">Important Safety Tips for {selectedCountry}</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {currentData.tips.map((tip, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-[#D98E04] mt-1">•</span>
                  <span className="text-[#0F1B2D]">{tip}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}