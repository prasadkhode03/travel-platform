"use client";
import Navbar from "@/components/layout/Navbar";
import { useState } from "react";
import Link from "next/link";
import { languagePhrases } from "../data/phrases";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function LanguagePage() {
  const [selectedLanguage, setSelectedLanguage] = useState("Japanese");
  const [activeCategory, setActiveCategory] = useState("All");

  const languages = ["Japanese", "French"];
  const categories = ["All", "Greetings", "Emergency", "Food & Dining", "Transportation"];

  // Filter phrases based on language AND category
  const filteredPhrases = languagePhrases.filter((phrase) => {
    const matchesLanguage = phrase.language === selectedLanguage;
    const matchesCategory = activeCategory === "All" || phrase.category === activeCategory;
    return matchesLanguage && matchesCategory;
  });

  // Function to use browser text-to-speech
  const speakText = (text: string, lang: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === "Japanese" ? "ja-JP" : "fr-FR";
      utterance.rate = 0.9; // Slightly slower for learners
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Your browser does not support speech synthesis.");
    }
  };

  return (
    <main className="min-h-screen bg-[#FAFBFC] pb-20">
      {/* Navigation */}
      <Navbar />

      {/* Header */}
      <section className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="text-3xl font-bold text-[#0F1B2D] md:text-4xl">
          Language Survival Kit
        </h1>
        <p className="mt-4 text-lg text-[#5A6B7B]">
          Learn essential phrases to communicate confidently on your trip.
        </p>
      </section>

      {/* Controls */}
      <section className="mx-auto max-w-4xl px-6 mb-8 space-y-6">
        {/* Language Selector */}
        <div>
          <label className="block text-sm font-medium text-[#5A6B7B] mb-2">Select Language</label>
          <div className="flex gap-2">
            {languages.map((lang) => (
              <Button
                key={lang}
                variant={selectedLanguage === lang ? "default" : "outline"}
                onClick={() => setSelectedLanguage(lang)}
                className={selectedLanguage === lang ? "bg-[#0E7C86] hover:bg-[#0A646C]" : ""}
              >
                {lang}
              </Button>
            ))}
          </div>
        </div>

        {/* Category Filters */}
        <div>
          <label className="block text-sm font-medium text-[#5A6B7B] mb-2">Category</label>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-[#FF8A3D] text-white"
                    : "bg-white border border-[#E4E9EE] text-[#5A6B7B] hover:bg-gray-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Phrase Grid */}
      <section className="mx-auto max-w-4xl px-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredPhrases.map((phrase, index) => (
            <Card key={index} className="border-[#E4E9EE]">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0E7C86] bg-[#0E7C86]/10 px-2 py-1 rounded">
                    {phrase.category}
                  </span>
                  <button
                    onClick={() => speakText(phrase.native, phrase.language)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0F1B2D] text-white hover:bg-gray-800 transition-colors"
                    title="Play Audio"
                  >
                    🔊
                  </button>
                </div>
                <h3 className="text-lg font-bold text-[#0F1B2D] mt-4">{phrase.english}</h3>
                <p className="text-2xl font-semibold text-[#0E7C86] mt-1">{phrase.native}</p>
                <p className="text-sm text-[#5A6B7B] mt-2 italic">Pronunciation: {phrase.pronunciation}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}