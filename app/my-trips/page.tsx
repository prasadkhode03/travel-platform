"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function MyTripsPage() {
  // State to hold the saved trips
  const [savedTrips, setSavedTrips] = useState<any[]>([]);
    const { data: session, status } = useSession();
  const router = useRouter();

  // Protect the page: redirect to login if not authenticated
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }
  // Load trips from Local Storage when the page loads
  useEffect(() => {
    const storedTrips = localStorage.getItem("wayfinder_trips");
    if (storedTrips) {
      setSavedTrips(JSON.parse(storedTrips));
    }
  }, []);

  // Function to delete a specific trip
  const deleteTrip = (tripId: string) => {
    const updatedTrips = savedTrips.filter((trip) => trip.id !== tripId);
    setSavedTrips(updatedTrips);
    localStorage.setItem("wayfinder_trips", JSON.stringify(updatedTrips));
  };

  return (
    <main className="min-h-screen bg-[#FAFBFC] pb-20">
      {/* Navigation */}
      <Navbar />

      {/* Header */}
      <section className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="text-3xl font-bold text-[#0F1B2D] md:text-4xl">My Saved Trips</h1>
        <p className="mt-4 text-lg text-[#5A6B7B]">
          Your personal travel dashboard. View and manage your itineraries.
        </p>
      </section>

      {/* Trips List */}
      <section className="mx-auto max-w-4xl px-6">
        {savedTrips.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-[#E4E9EE]">
            <span className="text-4xl mb-4 block">🧳</span>
            <h3 className="text-xl font-semibold text-[#0F1B2D]">No saved trips yet</h3>
            <p className="text-[#5A6B7B] mt-2 mb-6">Plan your next adventure and save it here.</p>
            <Link href="/planner">
              <Button className="bg-[#0E7C86] hover:bg-[#0A646C]">Create a New Trip</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {savedTrips.map((trip) => (
              <Card key={trip.id} className="border-[#E4E9EE] hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl text-[#0F1B2D]">{trip.title}</CardTitle>
                    <CardDescription className="text-[#5A6B7B] mt-1">
                      Saved on: {new Date(trip.savedAt).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                      onClick={() => deleteTrip(trip.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 text-sm text-[#5A6B7B]">
                    <div className="bg-gray-100 px-3 py-1 rounded-full font-medium">
                      {trip.days.length} Days
                    </div>
                    <div className="bg-gray-100 px-3 py-1 rounded-full font-medium">
                      {trip.days.reduce((acc: number, day: any) => acc + day.activities.length, 0)} Activities
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}