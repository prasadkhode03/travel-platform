"use client";
import Navbar from "@/components/layout/Navbar";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation"; // Needed for redirecting after save
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Activity = { id: string; time: string; text: string };
type TripDay = { id: string; dayNumber: number; title: string; activities: Activity[] };

export default function PlannerPage() {
  const router = useRouter();
  const [tripTitle, setTripTitle] = useState("My Trip to Japan");
  const [days, setDays] = useState<TripDay[]>([
    { id: "d1", dayNumber: 1, title: "Arrival & Check-in", activities: [] }
  ]);
  
  const [newActivityText, setNewActivityText] = useState("");
  const [newActivityTime, setNewActivityTime] = useState("09:00");
  const [activeDayId, setActiveDayId] = useState<string | null>(null);

  const addDay = () => {
    const nextDayNum = days.length + 1;
    const newDay: TripDay = {
      id: `d${Date.now()}`,
      dayNumber: nextDayNum,
      title: `Day ${nextDayNum} - Exploring`,
      activities: []
    };
    setDays([...days, newDay]);
  };

  const removeDay = (dayId: string) => {
    setDays(days.filter(d => d.id !== dayId));
  };

  const addActivity = (dayId: string) => {
    if (!newActivityText.trim()) return;
    const newActivity: Activity = {
      id: `a${Date.now()}`,
      time: newActivityTime,
      text: newActivityText
    };
    setDays(days.map(day => {
      if (day.id === dayId) {
        return { ...day, activities: [...day.activities, newActivity] };
      }
      return day;
    }));
    setNewActivityText("");
    setActiveDayId(null);
  };

  const removeActivity = (dayId: string, activityId: string) => {
    setDays(days.map(day => {
      if (day.id === dayId) {
        return { ...day, activities: day.activities.filter(a => a.id !== activityId) };
      }
      return day;
    }));
  };

  // NEW FUNCTION: Save the trip to local storage
  const saveTrip = () => {
    const newTrip = {
      id: `trip_${Date.now()}`,
      title: tripTitle,
      days: days,
      savedAt: new Date().toISOString()
    };

    // Get existing trips (or empty array if none exist)
    const existingTrips = JSON.parse(localStorage.getItem("wayfinder_trips") || "[]");
    
    // Add the new trip and save back to local storage
    localStorage.setItem("wayfinder_trips", JSON.stringify([...existingTrips, newTrip]));
    
    // Redirect user to their saved trips dashboard
    router.push("/my-trips");
  };

  return (
    <main className="min-h-screen bg-[#FAFBFC] pb-20">
      <Navbar />

      <section className="mx-auto max-w-4xl px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div className="w-full">
            <label className="text-sm font-medium text-[#5A6B7B]">Trip Name</label>
            <Input 
              value={tripTitle}
              onChange={(e) => setTripTitle(e.target.value)}
              className="text-3xl font-bold text-[#0F1B2D] border-none shadow-none px-0 focus-visible:ring-0 h-auto bg-transparent"
            />
            <p className="text-[#5A6B7B] mt-2">Plan your day-by-day itinerary here.</p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <Button onClick={saveTrip} className="bg-[#FF8A3D] hover:bg-[#E67A2E] text-white font-semibold shadow-md w-full md:w-auto">
              💾 Save Trip
            </Button>
            <Button onClick={addDay} className="bg-[#0E7C86] hover:bg-[#0A646C] shrink-0">
              + Add Day
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6">
        <div className="space-y-8">
          {days.map((day) => (
            <Card key={day.id} className="border-[#E4E9EE] overflow-hidden">
              <div className="bg-[#0F1B2D] px-6 py-4 flex justify-between items-center text-white">
                <h3 className="text-lg font-semibold">Day {day.dayNumber}: {day.title}</h3>
                <button 
                  onClick={() => removeDay(day.id)}
                  className="text-sm text-gray-300 hover:text-red-400 transition-colors"
                >
                  Remove Day
                </button>
              </div>
              
              <CardContent className="p-6">
                {day.activities.length === 0 ? (
                  <p className="text-sm text-[#5A6B7B] italic mb-4">No activities planned yet.</p>
                ) : (
                  <div className="space-y-3 mb-6 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-[#E4E9EE] before:to-transparent">
                    {day.activities.sort((a,b) => a.time.localeCompare(b.time)).map((activity) => (
                      <div key={activity.id} className="relative flex items-center justify-between md:justify-start gap-4">
                        <div className="flex items-center gap-4 bg-white border border-[#E4E9EE] rounded-lg p-3 w-full z-10 shadow-sm">
                          <span className="font-mono text-sm font-semibold text-[#0E7C86] bg-[#0E7C86]/10 px-2 py-1 rounded">
                            {activity.time}
                          </span>
                          <span className="text-[#0F1B2D] flex-1">{activity.text}</span>
                          <button 
                            onClick={() => removeActivity(day.id, activity.id)}
                            className="text-gray-400 hover:text-red-500"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeDayId === day.id ? (
                  <div className="flex flex-col sm:flex-row gap-2 mt-4 bg-gray-50 p-4 rounded-lg border border-[#E4E9EE]">
                    <Input 
                      type="time" 
                      value={newActivityTime}
                      onChange={(e) => setNewActivityTime(e.target.value)}
                      className="w-full sm:w-32 bg-white"
                    />
                    <Input 
                      placeholder="What are you doing? (e.g., Visit Senso-ji Temple)"
                      value={newActivityText}
                      onChange={(e) => setNewActivityText(e.target.value)}
                      className="w-full bg-white"
                      onKeyDown={(e) => e.key === 'Enter' && addActivity(day.id)}
                    />
                    <div className="flex gap-2">
                      <Button onClick={() => addActivity(day.id)} className="bg-[#0E7C86] hover:bg-[#0A646C]">Save</Button>
                      <Button variant="ghost" onClick={() => setActiveDayId(null)}>Cancel</Button>
                    </div>
                  </div>
                ) : (
                  <Button 
                    variant="outline" 
                    onClick={() => setActiveDayId(day.id)}
                    className="w-full border-dashed border-2 hover:bg-gray-50"
                  >
                    + Add Activity
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}