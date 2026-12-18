"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const pathname = usePathname();
  const { data: session, status } = useSession();

  const linkClass = (path: string) => {
    const baseClass = "text-sm font-medium transition-all duration-300 relative group";
    if (pathname === path) {
      return `${baseClass} text-[#0F1B2D]`;
    }
    return `${baseClass} text-gray-500 hover:text-[#0F1B2D]`;
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/20 bg-white/70 backdrop-blur-lg shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl font-bold tracking-tight text-[#0F1B2D] group-hover:text-[#0E7C86] transition-colors">Wayfinder</span>
        </Link>
        
        <div className="hidden gap-8 lg:flex items-center">
          <Link href="/countries" className={linkClass("/countries")}>Explore</Link>
          <Link href="/visa" className={linkClass("/visa")}>Visa</Link>
          <Link href="/currency" className={linkClass("/currency")}>Currency</Link>
          <Link href="/language" className={linkClass("/language")}>Language</Link>
          <Link href="/essentials" className={linkClass("/essentials")}>Essentials</Link>
          <Link href="/safety" className={linkClass("/safety")}>Safety</Link>
          <Link href="/assistant" className={linkClass("/assistant")}>AI Assistant</Link>
          <Link href="/my-trips" className={linkClass("/my-trips")}>My Trips</Link>
        </div>

        <div className="flex items-center gap-3">
          {status === "loading" ? (
            <span className="text-sm text-gray-400">...</span>
          ) : session ? (
            <>
              <span className="text-sm font-medium text-[#0F1B2D] hidden sm:block">
                {session.user?.name}
              </span>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => signOut({ callbackUrl: '/' })}
                className="border-gray-200 text-gray-600 hover:bg-gray-50 rounded-full px-5"
              >
                Sign Out
              </Button>
            </>
          ) : (
            <Link href="/login">
              <Button variant="default" size="sm" className="bg-[#0F1B2D] hover:bg-[#0E7C86] text-white rounded-full px-6 transition-all duration-300">
                Sign In
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}