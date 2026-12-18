"use client";
import Navbar from "@/components/layout/Navbar";
import { useState } from "react";
import Link from "next/link";
import { countries } from "../data/countries";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function CountriesPage() {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter countries based on search input
  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.continent.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#FAFBFC] pb-20">
      
      {/* Navigation bar */}
      <Navbar />

      {/* Header section */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="text-3xl font-bold text-[#0F1B2D] md:text-4xl">
          Explore Countries
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[#5A6B7B]">
          Discover essential travel information, visa requirements, and local services for destinations around the world.
        </p>

        {/* Search bar */}
        <div className="mt-8 max-w-md">
          <Input
            placeholder="Search by country name or continent..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-12 bg-white text-base"
          />
        </div>
      </section>

      {/* Countries Grid */}
      <section className="mx-auto max-w-6xl px-6">
        {filteredCountries.length === 0 ? (
          // Empty state if no search results
          <div className="rounded-xl border border-dashed border-[#E4E9EE] bg-white py-20 text-center">
            <h3 className="text-lg font-semibold text-[#0F1B2D]">No countries found</h3>
            <p className="mt-2 text-[#5A6B7B]">Try adjusting your search terms.</p>
            <Button 
              variant="outline" 
              className="mt-4"
              onClick={() => setSearchTerm("")}
            >
              Clear Search
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCountries.map((country) => (
              <Card key={country.code} className="overflow-hidden border-[#E4E9EE] transition-shadow hover:shadow-lg">
                
                {/* Country Image */}
                <div className="relative h-48 w-full overflow-hidden bg-gray-200">
                  <img
                    src={country.image}
                    alt={country.name}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 rounded-md bg-white/90 px-2 py-1 text-xs font-semibold uppercase tracking-wider text-[#0F1B2D] shadow-sm">
                    {country.continent}
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="text-xl text-[#0F1B2D]">{country.name}</CardTitle>
                  <CardDescription className="text-[#5A6B7B]">
                    {country.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  {/* Country Info Grid */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="block text-xs font-medium uppercase tracking-wider text-[#5A6B7B]">Capital</span>
                      <span className="font-medium text-[#0F1B2D]">{country.capital}</span>
                    </div>
                    <div>
                      <span className="block text-xs font-medium uppercase tracking-wider text-[#5A6B7B]">Language</span>
                      <span className="font-medium text-[#0F1B2D]">{country.language}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="block text-xs font-medium uppercase tracking-wider text-[#5A6B7B]">Currency</span>
                      <span className="font-medium text-[#0F1B2D]">{country.currency}</span>
                    </div>
                  </div>

                  {/* Explore Button */}
                  <Link href={`/countries/${country.code}`}>
                    <Button className="mt-6 w-full bg-[#0E7C86] hover:bg-[#0A646C]">
                      Explore {country.name}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}