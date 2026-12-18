"use client";

import { useState, useRef, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

// Type definition for a message
type Message = {
  id: string;
  role: "user" | "ai";
  text: string;
};

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "ai",
      text: "Hello! I'm your Wayfinder AI assistant. I can help you with visa questions, currency conversions, emergency numbers, and travel tips. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  // Ref to auto-scroll to the bottom of the chat
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll whenever messages change
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // The "Simulated AI Brain"
  const generateResponse = (userInput: string): string => {
    const text = userInput.toLowerCase();

    // 1. Check for Visa queries
    if (text.includes("visa") || text.includes("passport")) {
      return "You can check exact visa requirements using our Visa Checker tool! It takes your passport nationality and destination into account. Just click 'Visa & Entry' in the top menu. Note: Always verify with official government sources before booking.";
    }

    // 2. Check for Currency queries
    if (text.includes("currency") || text.includes("money") || text.includes("exchange")) {
      return "I see you're asking about money! Use our Currency Converter tool (top menu) to get live mid-market exchange rates. Keep in mind that actual cash exchange rates or card fees may vary slightly.";
    }

    // 3. Check for Emergency/Safety queries
    if (text.includes("emergency") || text.includes("hospital") || text.includes("police") || text.includes("help")) {
      return "If you are in an emergency, please go to our Safety Center (top menu). It lists the exact police, ambulance, and embassy numbers for your destination. If you are in immediate danger, call your local emergency number.";
    }

    // 4. Check for specific country queries (Simulated)
    if (text.includes("japan")) {
      return "Japan is a wonderful destination! Did you know their emergency numbers are 110 (Police) and 119 (Fire/Ambulance)? They use Type A & B plugs. You can find more details on our Japan country page.";
    }
    if (text.includes("france") || text.includes("paris")) {
      return "France is beautiful! Their general emergency number is 112. Remember to validate your metro tickets in Paris to avoid fines. Check our France country page for more info.";
    }
    if (text.includes("india") || text.includes("delhi")) {
      return "India is an incredible mix of cultures. The all-in-one emergency number is 112. Avoid drinking tap water and stick to bottled water. Check our India page for more tips.";
    }

    // 5. Default fallback if no keywords match
    return "That's a great question! While I am still learning, I recommend checking our specific tools. You can use the 'Explore Countries' tool for destination info, the 'Visa' tool for entry rules, and the 'Language' tool to learn basic phrases. Always verify critical travel info with official sources.";
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // 1. Add user message
    const userMessage: Message = { id: Date.now().toString(), role: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // 2. Simulate network delay (so it feels like a real AI thinking)
    setTimeout(() => {
      const aiText = generateResponse(userMessage.text);
      const aiMessage: Message = { id: (Date.now() + 1).toString(), role: "ai", text: aiText };
      
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1200); // 1.2 second delay
  };

  return (
    <main className="min-h-screen bg-[#FAFBFC] flex flex-col">
      <Navbar />

      <div className="flex-1 mx-auto w-full max-w-4xl px-4 py-8 flex flex-col">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#0F1B2D]">AI Travel Assistant</h1>
          <p className="text-[#5A6B7B] mt-2">Ask me anything about your trip.</p>
        </div>

        {/* Chat Window */}
        <Card className="flex-1 border-[#E4E9EE] shadow-sm flex flex-col overflow-hidden min-h-[500px]">
          <CardContent className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-5 py-3 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#0E7C86] text-white rounded-br-none"
                      : "bg-gray-100 text-[#0F1B2D] rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-2xl rounded-bl-none px-5 py-3 flex gap-1 items-center">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></span>
                </div>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </CardContent>

          {/* Chat Input */}
          <div className="p-4 border-t border-[#E4E9EE] bg-white">
            <form onSubmit={handleSend} className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g., Do I need a visa for Japan?"
                className="flex-1 h-12 rounded-full border-[#E4E9EE] bg-gray-50 focus-visible:ring-[#0E7C86]"
              />
              <Button 
                type="submit" 
                disabled={!input.trim() || isTyping}
                className="h-12 w-12 rounded-full bg-[#0E7C86] hover:bg-[#0A646C] p-0 flex items-center justify-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 ml-1">
                  <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
                </svg>
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </main>
  );
}