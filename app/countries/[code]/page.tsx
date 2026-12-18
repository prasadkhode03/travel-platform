"use client";

import { use } from "react";
import Link from "next/link";
import { countries } from "../../data/countries";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function CountryDetailPage({ params }: { params: Promise<{ code: string }> }) {
  // Unwrap the params (Next.js 15 requirement)
  const resolvedParams = use(params);
  
  // Find the specific country data
  const country = countries.find((c) => c.code === resolvedParams.code);

  // If the user types a random URL, show this:
  if (!country) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAFBFC]">
        <h1 className="text-2xl font-bold text-[#0F1B2D]">Country not found</h1>
        <Link href="/countries" className="mt-4">
          <Button variant="outline">Back to Countries</Button>
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAFBFC] pb-20">
      {/* Navigation */}
      <nav className="border-b bg-white px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-[#0E7C86]">Wayfinder</span>
          </Link>
          <div className="flex gap-4">
            <Link href="/countries">
              <Button variant="ghost" size="sm">← Back to Countries</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Image */}
      <div className="relative h-64 w-full bg-gray-900 md:h-96">
        <img
          src={country.image}
          alt={country.name}
          className="h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
          <div className="mx-auto max-w-6xl">
            <div className="inline-block rounded-md bg-[#0E7C86] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white mb-4">
              {country.continent}
            </div>
            <h1 className="text-4xl font-bold text-white md:text-5xl">{country.name}</h1>
            <p className="mt-2 max-w-2xl text-lg text-gray-200">{country.description}</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mx-auto mt-12 max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          
          {/* Left Column: Quick Facts */}
          <div className="md:col-span-1 space-y-6">
            <Card className="border-[#E4E9EE]">
              <CardHeader>
                <CardTitle className="text-lg text-[#0F1B2D]">Essential Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div>
                  <span className="block font-semibold text-[#5A6B7B]">Capital City</span>
                  <span className="text-[#0F1B2D]">{country.capital}</span>
                </div>
                <div>
                  <span className="block font-semibold text-[#5A6B7B]">Language</span>
                  <span className="text-[#0F1B2D]">{country.language}</span>
                </div>
                <div>
                  <span className="block font-semibold text-[#5A6B7B]">Currency</span>
                  <span className="text-[#0F1B2D]">{country.currency}</span>
                </div>
                <div>
                  <span className="block font-semibold text-[#5A6B7B]">Emergency Number</span>
                  <span className="font-mono text-[#0F1B2D]">{country.emergency}</span>
                </div>
                <div>
                  <span className="block font-semibold text-[#5A6B7B]">Plug Type / Voltage</span>
                  <span className="text-[#0F1B2D]">{country.plugType} / {country.voltage}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Visa & Details */}
          <div className="md:col-span-2 space-y-6">
            <Card className="border-[#E4E9EE]">
              <CardHeader>
                <CardTitle className="text-xl text-[#0F1B2D]">Visa & Entry Requirements</CardTitle>
                <CardDescription className="text-[#5A6B7B]">
                  Important: Requirements vary based on your passport nationality.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-[#0F1B2D] leading-relaxed">
                  {country.visaInfo}
                </p>
                <div className="mt-6 rounded-lg bg-[#FFF7ED] p-4 text-sm text-[#9A3412] border border-[#FFEDD5]">
                  <strong>Note:</strong> Always verify visa requirements with the official government embassy before booking flights.
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#E4E9EE]">
              <CardHeader>
                <CardTitle className="text-xl text-[#0F1B2D]">Travel Checklist</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-[#0F1B2D]">
                    <input type="checkbox" className="h-5 w-5 rounded border-gray-300 text-[#0E7C86] focus:ring-[#0E7C86]" />
                    Check passport validity (6 months recommended)
                  </li>
                  <li className="flex items-center gap-3 text-[#0F1B2D]">
                    <input type="checkbox" className="h-5 w-5 rounded border-gray-300 text-[#0E7C86] focus:ring-[#0E7C86]" />
                    Book accommodation for the first few nights
                  </li>
                  <li className="flex items-center gap-3 text-[#0F1B2D]">
                    <input type="checkbox" className="h-5 w-5 rounded border-gray-300 text-[#0E7C86] focus:ring-[#0E7C86]" />
                    Purchase travel insurance
                  </li>
                  <li className="flex items-center gap-3 text-[#0F1B2D]">
                    <input type="checkbox" className="h-5 w-5 rounded border-gray-300 text-[#0E7C86] focus:ring-[#0E7C86]" />
                    Download offline maps
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </main>
  );
}