import { useState } from "react";
import { Menu, X, Phone, MessageSquare, Sun, Moon } from "lucide-react";

interface HeaderProps {
  scrollToSection: (id: string) => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
}

export default function Header({ scrollToSection, isDarkMode, setIsDarkMode }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { labelEn: "Home", id: "home" },
    { labelEn: "Services", id: "services" },
    { labelEn: "Docs & Charges", id: "checker" },
    { labelEn: "Certificates", id: "certificates" },
    { labelEn: "About Us", id: "about" },
    { labelEn: "Contact Us", id: "contact" },
  ];

  const handleNavClick = (id: string) => {
    scrollToSection(id);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#fdfcfb]/95 dark:bg-slate-900/95 backdrop-blur-md border-b-2 border-yellow-200/80 dark:border-slate-800 shadow-md text-gray-900 dark:text-slate-100 transition-colors">
      {/* Top Tiny Announcement & Flag Bar */}
      <div className="bg-blue-900 dark:bg-slate-950 text-white text-xs px-4 sm:px-8 py-2 flex flex-col sm:flex-row justify-between items-center border-b border-yellow-450 dark:border-slate-800 gap-2">
        <div className="flex items-center space-x-2">
          {/* Tri-color Tiranga Badge */}
          <div className="flex space-x-0.5 h-3.5 items-center shrink-0">
            <div className="w-1.5 h-3.5 bg-[#FF9933] rounded-xs"></div>
            <div className="w-1.5 h-3.5 bg-white flex items-center justify-center rounded-xs">
              <div className="w-1 h-1 bg-[#000080] rounded-full"></div>
            </div>
            <div className="w-1.5 h-3.5 bg-[#138808] rounded-xs"></div>
          </div>
          <span className="font-bold tracking-wide text-[10px] sm:text-xs">
            Authorized Member of Digital India Point
          </span>
        </div>
        <div className="flex items-center space-x-4 shrink-0">
          <a href="tel:7908649537" className="flex items-center space-x-1 text-yellow-300 font-bold hover:text-white transition-colors">
            <Phone size={12} />
            <span>7908649537</span>
          </a>
          <span className="text-white/35">|</span>
          <span className="text-yellow-250 font-bold">Proprietor: DWIP SARKAR</span>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 sm:h-24">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer shrink-0" onClick={() => handleNavClick("home")}>
            <div className="p-2.5 bg-blue-900 dark:bg-slate-800 rounded-xl text-white shadow-md relative overflow-hidden group border-2 border-yellow-350 dark:border-slate-700 shrink-0">
              {/* Decorative radial yellow glows */}
              <div className="absolute -right-2 -bottom-2 w-8 h-8 rounded-full bg-yellow-400/25 blur-xs transition-transform duration-500 group-hover:scale-150"></div>
              {/* Dynamic Modern Digital Icon using SVG elements */}
              <svg className="w-5 h-5 stroke-current fill-none stroke-[2.5]" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
                <path d="M19 5l-2 2M7 17l-2 2M19 19l-2-2M7 7l-2-2" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg sm:text-2xl font-black uppercase tracking-tight text-blue-955 dark:text-white leading-none">
                DWIP <span className="text-red-600 font-extrabold">DIGITAL</span> POINT
              </h1>
              <p className="text-[10px] sm:text-xs text-yellow-650 dark:text-yellow-500 font-black tracking-widest uppercase mt-1">
                Digital India, Digital Services
              </p>
            </div>
          </div>

          {/* Desktop Nav Items - Centered in middle */}
          <nav className="hidden lg:flex space-x-5 xl:space-x-7 items-center justify-center flex-1 mx-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="cursor-pointer py-1.5 border-b-2 border-transparent hover:border-red-505 transition-all text-xs uppercase font-extrabold text-blue-955 dark:text-slate-200 hover:text-red-650 dark:hover:text-amber-450 tracking-tight leading-none"
              >
                {item.labelEn}
              </button>
            ))}
          </nav>

          {/* Right Controls - Theme toggle & contact */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Theme Toggle Button */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-700 dark:text-yellow-400 hover:bg-yellow-50/50 dark:hover:bg-slate-700 transition-all cursor-pointer shadow-xs"
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <a
              href="https://wa.me/917908649537"
              target="_blank"
              rel="referrer"
              className="flex items-center space-x-2 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors"
            >
              <MessageSquare size={13} />
              <span>WhatsApp Contact</span>
            </a>
          </div>

          {/* Mobile Right Container */}
          <div className="flex items-center space-x-2 lg:hidden">
            {/* Theme Toggle Button */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-lg border border-gray-205 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-700 dark:text-yellow-400 hover:bg-yellow-50/50 dark:hover:bg-slate-700 transition-all cursor-pointer"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <a
              href="https://wa.me/917908649537"
              target="_blank"
              rel="referrer"
              className="p-2 bg-green-500 rounded-lg text-white"
              aria-label="WhatsApp Quick Dial"
            >
              <MessageSquare size={16} />
            </a>

            {/* Menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-750 dark:text-slate-350 hover:bg-yellow-50 dark:hover:bg-slate-800 focus:outline-none"
              aria-label="Open Navigation Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-t border-yellow-105 dark:border-slate-850 px-4 pt-2 pb-6 space-y-2 shadow-inner">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="block w-full text-left px-3 py-2 rounded-lg border-l-4 border-transparent hover:border-red-650 hover:bg-yellow-50/50 dark:hover:bg-slate-800/50 transition-all"
            >
              <div className="text-sm font-black text-blue-950 dark:text-white">{item.labelEn}</div>
            </button>
          ))}
          <div className="pt-4 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs text-gray-550 dark:text-slate-400 font-bold">
              Proprietor: DWIP SARKAR
            </span>
            <span className="text-xs text-blue-900 dark:text-yellow-400 font-mono font-black">
              7908649537
            </span>
          </div>
        </div>
      )}
    </header>
  );
}
