"use client";
import { useState } from "react";
import Script from "next/script"; // ✅ Import Next.js Script

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* Floating Button */}
      <button
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition"
        onClick={() => setIsOpen(!isOpen)}
      >
        💬
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 w-80 bg-white shadow-lg rounded-lg overflow-hidden">
          <div className="bg-blue-600 text-white p-3 font-bold">AI Chatbot</div>
          <div className="p-3 h-64 overflow-y-auto space-y-2">
            <p className="text-gray-600">The Jotform chatbot will appear 👇</p>
          </div>
        </div>
      )}

      {/* ✅ Jotform Chatbot Embed */}
      <Script
        src="https://cdn.jotfor.ms/agent/embedjs/0198c677a8f4779dabed8bca8df82e21805a/embed.js?skipWelcome=1&maximizable=1"
        strategy="afterInteractive"
      />
    </div>
  );
}
