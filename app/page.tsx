"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { ArrowRight, Globe, ShieldCheck, Wallet, Languages, MapPin, Calendar } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { countries } from "./data/countries";

// Animation variants for scroll reveals
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

export default function Home() {
  const popularDestinations = countries.slice(0, 3);

  const tools = [
    { title: "Visa Checker", desc: "Check entry requirements instantly.", icon: ShieldCheck, href: "/visa", color: "bg-blue-50 text-blue-600" },
    { title: "Currency Converter", desc: "Live mid-market exchange rates.", icon: Wallet, href: "/currency", color: "bg-green-50 text-green-600" },
    { title: "Language Kit", desc: "Essential phrases with audio.", icon: Languages, href: "/language", color: "bg-purple-50 text-purple-600" },
    { title: "Nearby Essentials", desc: "Find hospitals, ATMs, and transit.", icon: MapPin, href: "/essentials", color: "bg-orange-50 text-orange-600" },
    { title: "Trip Planner", desc: "Build your day-by-day itinerary.", icon: Calendar, href: "/planner", color: "bg-indigo-50 text-indigo-600" },
    { title: "AI Assistant", desc: "Get instant travel answers.", icon: Globe, href: "/assistant", color: "bg-teal-50 text-teal-600" },
  ];

  return (
    <main className="min-h-screen bg-[#F9F8F6]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop" 
            alt="Travel Background" 
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-[#F9F8F6]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center mt-[-50px]">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight"
          >
            Travel smarter, <br className="hidden md:block"/> not harder.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-light"
          >
            One platform for every destination. Check visas, convert currencies, and plan your journey with confidence.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link href="/countries">
              <Button size="lg" className="bg-[#0E7C86] hover:bg-[#0A646C] text-white rounded-full px-8 h-14 text-lg shadow-lg hover:shadow-xl transition-all">
                Explore Destinations
              </Button>
            </Link>
            <Link href="/visa">
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20 rounded-full px-8 h-14 text-lg">
                Check Visa Requirements
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Tools Grid Section */}
      <section className="relative z-20 mx-auto max-w-7xl px-6 -mt-24 pb-20">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {tools.map((tool) => (
            <motion.div key={tool.title} variants={fadeUp}>
              <Link href={tool.href} className="block h-full group">
                <Card className="h-full border-none shadow-sm hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-md rounded-2xl overflow-hidden group-hover:-translate-y-1">
                  <CardHeader>
                    <div className={`h-12 w-12 rounded-xl flex items-center justify-center mb-4 ${tool.color}`}>
                      <tool.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl text-[#0F1B2D] flex items-center justify-between">
                      {tool.title}
                      <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-[#0E7C86] group-hover:translate-x-1 transition-all" />
                    </CardTitle>
                    <CardDescription className="text-gray-500 text-base mt-2">{tool.desc}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Popular Destinations */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F1B2D]">Curated Destinations</h2>
            <p className="text-gray-500 mt-3 text-lg">Handpicked places for your next adventure.</p>
          </div>
          <Link href="/countries">
            <Button variant="ghost" className="text-[#0E7C86] hover:bg-[#0E7C86]/5 text-lg rounded-full">
              View all destinations <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {popularDestinations.map((country, idx) => (
            <motion.div 
              key={country.code}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Link href={`/countries/${country.code}`}>
                <div className="group relative h-[400px] w-full rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500">
                  <img
                    src={country.image}
                    alt={country.name}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                  
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                    <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold text-white tracking-wide uppercase mb-3">
                      {country.continent}
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-2">{country.name}</h3>
                    <p className="text-gray-200 text-sm line-clamp-2">{country.description}</p>
                    
                    <div className="mt-6 flex items-center text-white text-sm font-medium">
                      Explore <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-16 mt-10">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-[#0F1B2D]">Wayfinder</span>
          </div>
          <p className="text-sm text-gray-400">© 2026 Wayfinder Travel Intelligence. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}