"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function BudgetPage() {
  const [days, setDays] = useState<string>("7");
  const [travellers, setTravellers] = useState<string>("2");
  const [accommodation, setAccommodation] = useState("mid");
  const [food, setFood] = useState("mid");
  const [activities, setActivities] = useState("mid");

  // Base daily costs per person in USD (Simulated averages)
  const baseCosts = {
    accommodation: { budget: 30, mid: 100, luxury: 300 },
    food: { budget: 20, mid: 60, luxury: 150 },
    activities: { budget: 10, mid: 40, luxury: 100 },
    transport: 15 // Flat rate for local transport
  };

  const calculateCosts = () => {
    const numDays = parseInt(days) || 1;
    const numTravellers = parseInt(travellers) || 1;

    const accCost = baseCosts.accommodation[accommodation as keyof typeof baseCosts.accommodation];
    const foodCost = baseCosts.food[food as keyof typeof baseCosts.food];
    const actCost = baseCosts.activities[activities as keyof typeof baseCosts.activities];
    const transCost = baseCosts.transport;

    const dailyPerPerson = accCost + foodCost + actCost + transCost;
    const totalDaily = dailyPerPerson * numTravellers;
    const totalTrip = totalDaily * numDays;

    return {
      dailyPerPerson,
      totalDaily,
      totalTrip
    };
  };

  const costs = calculateCosts();

  return (
    <main className="min-h-screen bg-[#FAFBFC] pb-20">
      <Navbar />

      <section className="mx-auto max-w-5xl px-6 py-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-[#0F1B2D] md:text-4xl">Travel Budget Calculator</h1>
          <p className="mt-4 text-lg text-[#5A6B7B]">Estimate your trip expenses before you go.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Input Form */}
          <Card className="border-[#E4E9EE]">
            <CardHeader>
              <CardTitle className="text-xl text-[#0F1B2D]">Trip Details</CardTitle>
              <CardDescription>Adjust your preferences to see the estimate.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#0F1B2D] mb-2">Number of Days</label>
                  <Input type="number" value={days} onChange={(e) => setDays(e.target.value)} min="1" className="h-12" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0F1B2D] mb-2">Travellers</label>
                  <Input type="number" value={travellers} onChange={(e) => setTravellers(e.target.value)} min="1" className="h-12" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0F1B2D] mb-2">Accommodation Style</label>
                <select value={accommodation} onChange={(e) => setAccommodation(e.target.value)} className="flex h-12 w-full rounded-md border border-[#E4E9EE] bg-white px-3 py-2 text-base focus:border-[#0E7C86] focus:outline-none focus:ring-1 focus:ring-[#0E7C86]">
                  <option value="budget">Budget (Hostels)</option>
                  <option value="mid">Mid-Range (Hotels)</option>
                  <option value="luxury">Luxury (4-5 Star)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0F1B2D] mb-2">Food & Dining</label>
                <select value={food} onChange={(e) => setFood(e.target.value)} className="flex h-12 w-full rounded-md border border-[#E4E9EE] bg-white px-3 py-2 text-base focus:border-[#0E7C86] focus:outline-none focus:ring-1 focus:ring-[#0E7C86]">
                  <option value="budget">Budget (Street Food)</option>
                  <option value="mid">Mid-Range (Casual Dining)</option>
                  <option value="luxury">Luxury (Fine Dining)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0F1B2D] mb-2">Activities & Tours</label>
                <select value={activities} onChange={(e) => setActivities(e.target.value)} className="flex h-12 w-full rounded-md border border-[#E4E9EE] bg-white px-3 py-2 text-base focus:border-[#0E7C86] focus:outline-none focus:ring-1 focus:ring-[#0E7C86]">
                  <option value="budget">Mostly Free Sightseeing</option>
                  <option value="mid">A few paid tours</option>
                  <option value="luxury">Premium Experiences</option>
                </select>
              </div>

            </CardContent>
          </Card>

          {/* Results Panel */}
          <Card className="border-[#E4E9EE] bg-[#0F1B2D] text-white shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl">Estimated Budget</CardTitle>
              <CardDescription className="text-gray-400">Approximate amounts in USD.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              
              <div className="border-b border-gray-700 pb-4">
                <p className="text-sm text-gray-400 mb-1">Total Trip Estimate</p>
                <p className="text-5xl font-bold text-[#FF8A3D]">${costs.totalTrip.toLocaleString()}</p>
                <p className="text-xs text-gray-400 mt-2">For {travellers} traveller(s) over {days} days</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Daily Total</p>
                  <p className="text-2xl font-semibold">${costs.totalDaily.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Per Person / Day</p>
                  <p className="text-2xl font-semibold">${costs.dailyPerPerson.toLocaleString()}</p>
                </div>
              </div>

              <div className="bg-gray-800 rounded-lg p-4 mt-4 text-xs text-gray-300 leading-relaxed">
                <strong>Note:</strong> This is an estimate. Flight costs, travel insurance, and shopping are not included. Actual prices vary by destination and season.
              </div>
            </CardContent>
          </Card>

        </div>
      </section>
    </main>
  );
}