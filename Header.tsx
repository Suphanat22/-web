import React, { useState } from "react";
import { MessageSquare, Trophy, Award, Users, FileText, Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "หน้าแรก", href: "#hero", icon: Trophy },
    { label: "เส้นทางนักแข่ง", href: "#roadmap", icon: Award },
    { label: "ผลงานระดับโลก", href: "#hall-of-fame", icon: FileText },
    { label: "ชุมชนดิสคอร์ด", href: "#community", icon: Users },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass-panel border-x-0 border-t-0 border-b border-white/5 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <a href="#hero" className="flex items-center space-x-3 group select-none">
            <div className="relative flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-yellow-400 via-amber-500 to-amber-600 rounded-xl shadow-[0_0_15px_rgba(245,158,11,0.3)] border border-yellow-300/20 group-hover:scale-105 transition-transform duration-300 overflow-hidden">
              <span className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2),transparent)]"></span>
              <Trophy className="w-5 h-5 md:w-6 md:h-6 text-black transform group-hover:rotate-6 transition-transform duration-300" />
            </div>
            
            {/* Tagline block */}
            <div className="flex flex-col">
              <span className="text-sm md:text-base font-black tracking-tight text-white group-hover:text-yellow-400 transition-colors uppercase font-display bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-yellow-400">
                รวมทัวร์โดดร่ม
              </span>
              <span className="text-[8px] md:text-[9px] font-mono font-extrabold text-white/50 tracking-[0.2em] uppercase -mt-0.5">
                FREE FIRE ESPORTS TH
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all"
                >
                  <Icon className="w-4 h-4 text-yellow-400" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Discord CTA Key */}
          <div className="hidden md:flex items-center">
            <a
              href="#community"
              className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-xs font-bold text-white rounded-lg group bg-gradient-to-br from-yellow-500 to-amber-600 hover:text-white focus:ring-2 focus:outline-none focus:ring-yellow-800 transition"
            >
              <span className="relative px-5 py-2 transition-all ease-in duration-700 bg-neutral-900 rounded-md group-hover:bg-opacity-0">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  เข้าร่วมชุมชนดิสคอร์ด
                </span>
              </span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/5 focus:outline-none focus:ring-1 focus:ring-white/20"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-panel border-x-0 border-b-1 border-t-0 p-4 space-y-2 animate-fade-in">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 transition"
              >
                <Icon className="w-5 h-5 text-yellow-500" />
                <span>{item.label}</span>
              </a>
            );
          })}
          <div className="pt-4 pb-2">
            <a
              href="#community"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center w-full px-4 py-3 rounded-lg bg-yellow-500 text-black text-center font-bold text-sm shadow-lg hover:bg-yellow-400 transition"
            >
              เข้าสู่ดิสคอร์ดทั้งหมด
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
