"use client";
import Navbar from "@/components/layout/Navbar";
import { useState } from "react";
import Link from "next/link";
import { places } from "../data/places";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function EssentialsPage() {
  const [selectedCity, setSelectedCity] = useState("Tokyo");
  const [activeCategory, setActiveCategory] = useState("All");

  const cities = ["Tokyo", "Paris", "New Delhi"];
  const categories = ["All", "Healthcare", "Financial", "Transportation"];

  // Filter places based on selected city and category
  const filteredPlaces = places.filter((place) => {
    const matchesCity = place.city === selectedCity;
    const matchesCategory = activeCategory === "All" || place.category === activeCategory;
    return matchesCity && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-[#FAFBFC] pb-20">
      {/* Navigation */}
      <Navbar />

      {/* Header */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="text-3xl font-bold text-[#0F1B2D] md:text-4xl">
          Nearby Essentials
        </h1>
        <p className="mt-4 text-lg text-[#5A6B7B]">
          Find hospitals, ATMs, and transport in your current destination.
        </p>
      </section>

      {/* Controls */}
      <section className="mx-auto max-w-6xl px-6 mb-8 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
        {/* City Selector */}
        <div className="flex gap-2">
          {cities.map((city) => (
            <Button
              key={city}
              variant={selectedCity === city ? "default" : "outline"}
              onClick={() => setSelectedCity(city)}
              className={selectedCity === city ? "bg-[#0F1B2D] hover:bg-gray-800 text-white" : ""}
            >
              {city}
            </Button>
          ))}
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-[#0E7C86] text-white"
                  : "bg-white border border-[#E4E9EE] text-[#5A6B7B] hover:bg-gray-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Places Grid */}
      <section className="mx-auto max-w-6xl px-6">
        {filteredPlaces.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-[#E4E9EE]">
            <h3 className="text-lg font-semibold text-[#0F1B2D]">No places found</h3>
            <p className="text-[#5A6B7B] mt-2">Try selecting a different category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPlaces.map((place) => (
              <Card key={place.id} className="border-[#E4E9EE] hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded ${
                      place.category === 'Healthcare' ? 'bg-red-100 text-red-700' :
                      place.category === 'Financial' ? 'bg-green-100 text-green-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {place.category}
                    </span>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      place.open === '24/7' ? 'bg-gray-100 text-gray-700' : 'bg-orange-50 text-orange-700'
                    }`}>
                      {place.open === '24/7' ? 'Open 24/7' : place.open}
                    </span>
                  </div>
                  <CardTitle className="text-xl text-[#0F1B2D] mt-2">{place.name}</CardTitle>
                  <CardDescription className="text-[#5A6B7B] flex items-center gap-1 mt-1">
                    📍 {place.address}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between border-b border-[#E4E9EE] pb-2">
                      <span className="text-[#5A6B7B]">Phone</span>
                      <span className="font-medium text-[#0F1B2D]">{place.phone}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#E4E9EE] pb-2">
                      <span className="text-[#5A6B7B]">City</span>
                      <span className="font-medium text-[#0F1B2D]">{place.city}, {place.country}</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full mt-4 border-[#0E7C86] text-[#0E7C86] hover:bg-[#0E7C86] hover:text-white transition-colors">
                    Get Directions
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}