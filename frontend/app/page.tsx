"use client";
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Send, Bot, User, Sparkles, Command } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const API_BASE = "http://localhost:8000";

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { role: "bot", text: "Connection established. I am OpenClaw. How can I assist your local workflow today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = { role: "user", text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await axios.post(`${API_BASE}/chat`, { message: input });
      setMessages(prev => [...prev, { role: "bot", text: res.data.response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: "bot", text: "Connectivity error. Please ensure the backend is running." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-void text-slate-200 font-sans">
      {/* Left Panel - System Info */}
      <aside className="w-80 border-r border-slate-800 bg-deep p-6 hidden lg:flex flex-col gap-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-accent rounded-lg shadow-lg shadow-accent/20">
            <Bot size={24} className="text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">OpenClaw <span className="text-accent">OS</span></h1>
        </div>

        <div className="space-y-6">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Quick Commands</h3>
            <div className="grid grid-cols-1 gap-2">
              {["Check Health", "Summarize Tickets", "Panic Revert", "System Status"].map(cmd => (
                <button 
                  key={cmd} 
                  onClick={() => setInput(cmd)}
                  className="text-left px-3 py-2 rounded-md text-xs bg-slate-800 hover:bg-slate-700 transition-colors text-slate-300 flex items-center gap-2"
                >
                  <Command size={12} /> {cmd}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">System Status</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Engine</span>
                <span className="text-green-400">Online</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Latency</span>
                <span className="text-slate-300">24ms</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col relative">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={i} 
                className={`flex gap-4 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "bot" && (
                  <div className="p-2 rounded-lg bg-slate-800 border border-slate-700 h-fit">
                    <Bot size={20} className="text-accent" />
                  </div>
                )}
                <div className={`max-w-2xl p-4 rounded-2xl ${
                  msg.role === "user" ? "bg-accent text-white rounded-tr-none shadow-lg shadow-accent/20" : "bg-slate-900 text-slate-200 rounded-tl-none border border-slate-800"
                }`}>
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                </div>
                {msg.role === "user" && (
                  <div className="p-2 rounded-lg bg-slate-800 border border-slate-700 h-fit">
                    <User size={20} className="text-slate-400" />
                  </div>
                )}
              </motion.div>
            ))}
            {isLoading && (
              <div className="flex gap-4 justify-start">
                <div className="p-2 rounded-lg bg-slate-800 border border-slate-700 h-fit">
                  <Bot size={20} className="text-accent animate-pulse" />
                </div>
                <div className="p-4 rounded-2xl bg-slate-900 text-slate-500 italic rounded-tl-none border border-slate-800">
                  OpenClaw is thinking...
                </div>
              </div>
            )}
          </AnimatePresence>
          <div ref={scrollRef} />
        </div>

        <div className="p-6 bg-gradient-to-t from-void via-void to-transparent">
          <div className="max-w-4xl mx-auto relative">
            <input 
              className="w-full p-4 pr-16 rounded-2xl bg-slate-900 border border-slate-800 focus:border-accent outline-none transition-all text-white shadow-2xl placeholder:text-slate-600"
              placeholder="Communicate with OpenClaw..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button 
              onClick={handleSend}
              className="absolute right-3 top-3 p-2 bg-accent text-white rounded-xl hover:bg-blue-600 transition-all shadow-lg shadow-accent/30"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
