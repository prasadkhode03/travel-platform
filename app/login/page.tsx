"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const result = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    if (result?.error) {
      setError("Invalid email or password. Try test@example.com / password123");
      setIsLoading(false);
    } else {
      // Success! Redirect to My Trips
      router.push("/my-trips");
      router.refresh(); // Refresh to update auth state
    }
  };

  return (
    <main className="min-h-screen bg-[#FAFBFC]">
      <Navbar />
      
      <div className="flex items-center justify-center py-20 px-4">
        <Card className="w-full max-w-md border-[#E4E9EE] shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-[#0F1B2D]">Welcome Back</CardTitle>
            <CardDescription className="text-[#5A6B7B]">Log in to access your saved trips.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-50 text-red-600 text-sm p-3 rounded-md border border-red-100 text-center">
                  {error}
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-[#0F1B2D] mb-1">Email</label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="test@example.com"
                  required
                  className="h-11"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[#0F1B2D] mb-1">Password</label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="h-11"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full h-11 bg-[#0E7C86] hover:bg-[#0A646C] text-white text-base font-medium mt-2"
                disabled={isLoading}
              >
                {isLoading ? "Logging in..." : "Log In"}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-[#5A6B7B]">
              <p>Don't have an account? (Registration is coming soon)</p>
              <div className="mt-4 p-3 bg-gray-50 rounded text-xs text-gray-500 border border-gray-100">
                <strong>Demo Credentials:</strong><br/>
                Email: test@example.com<br/>
                Password: password123
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}