import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Users, 
  CheckCircle, 
  Sparkles, 
  Phone, 
  MessageSquare, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Award,
  ChevronDown,
  Building2
} from "lucide-react";
import { servicesData, englishTranslations, faqsData } from "./data/services";
import Header from "./components/Header";
import ServiceCard from "./components/ServiceCard";
import DocumentChecker from "./components/DocumentChecker";
import CertificateViewer from "./components/CertificateViewer";
import ContactSection from "./components/ContactSection";

export default function App() {
  const [preselectedServiceId, setPreselectedServiceId] = useState<string>("");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [isShopOpen, setIsShopOpen] = useState<boolean>(true);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Monitor page scroll to toggle the Back-to-Top trigger smoothly
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 350);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Toggle dark mode class on document element
  useEffect(() => {
    try {
      if (isDarkMode) {
        document.documentElement.classList.add("dark");
        document.body.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        document.body.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
    } catch {
      if (isDarkMode) {
        document.documentElement.classList.add("dark");
        document.body.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
        document.body.classList.remove("dark");
      }
    }
  }, [isDarkMode]);

  // Dynamic Check for Opening Hours (11:00 AM to 08:00 PM, Monday to Saturday)
  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
      const hours = now.getHours();
      const minutes = now.getMinutes();

      const isWorkingDay = day >= 1 && day <= 6; // Monday to Saturday
      const totalMinutes = hours * 60 + minutes;
      const openMinutes = 11 * 60; // 11:00 AM
      const closeMinutes = 20 * 60; // 08:00 PM

      const isOpen = isWorkingDay && totalMinutes >= openMinutes && totalMinutes < closeMinutes;
      setIsShopOpen(isOpen);
    };

    checkOpenStatus();
    const timer = setInterval(checkOpenStatus, 30000); // Check every 30 seconds
    return () => clearInterval(timer);
  }, []);

  // Directly bind English translations as our ceiling of functional state
  const t = englishTranslations;

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Calculate a slight header offset for smooth scrolling
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleCheckDocsForService = (serviceId: string) => {
    setPreselectedServiceId(serviceId);
    scrollToSection("checker");
  };

  return (
    <div className="min-h-screen bg-[#fdfcfb] dark:bg-slate-950 flex flex-col font-sans antialiased text-gray-900 dark:text-slate-100 border-[10px] border-blue-900 dark:border-slate-900 transition-colors duration-200">
      
      {/* 1. Header (Sticky navigation and contact helper) */}
      <Header scrollToSection={scrollToSection} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />

      {/* 2. Hero Section (Prominent "DWIP DIGITAL POINT", English Taglines, Dual Large CTA buttons) */}
      <section 
        id="home" 
        className="relative bg-gradient-to-b from-yellow-50/65 via-[#fdfcfb] to-[#fdfcfb] dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-b-2 border-yellow-250 dark:border-slate-800"
      >
        {/* Decorative ambient glowing backdrops representing yellow theme highlights */}
        <div className="absolute right-0 top-0 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute left-12 bottom-0 w-72 h-72 bg-blue-900/5 rounded-full blur-2xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Left Content Column (7 columns) */}
          <div className="lg:col-span-12 xl:col-span-7 space-y-6 text-center xl:text-left">
            
            {/* Center Status indicator ticker - extremely premium village trust builder */}
            {isShopOpen ? (
              <div id="shop-status-badge" className="inline-flex flex-col items-center xl:items-start space-y-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-955 dark:text-emerald-400 px-4 py-2.5 rounded-2xl border-2 border-emerald-205 dark:border-emerald-800/60 text-xs font-bold leading-tight select-none shadow-xs w-full sm:w-auto">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 bg-emerald-600 rounded-full inline-block animate-ping"></span>
                  <span className="uppercase tracking-wider">Shop Open Now: 11:00 AM to 08:00 PM (Monday to Saturday)</span>
                </div>
              </div>
            ) : (
              <div id="shop-status-badge" className="inline-flex flex-col items-center xl:items-start space-y-1 bg-red-50 dark:bg-red-950/40 text-red-955 dark:text-red-400 px-4 py-2.5 rounded-2xl border-2 border-red-200 dark:border-red-900/60 text-xs font-bold leading-tight select-none shadow-xs w-full sm:w-auto">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 bg-red-600 rounded-full inline-block animate-pulse"></span>
                  <span className="uppercase tracking-wider">Shop Off Time: Center Closed Today (11:00 AM to 08:00 PM Mon-Sat)</span>
                </div>
              </div>
            )}

            {/* Business Title & Prominent Tagline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl font-black text-blue-955 dark:text-white tracking-tight leading-none uppercase">
                DWIP <span className="text-red-655 dark:text-red-500 font-black">DIGITAL</span> POINT
              </h1>
              <div className="border-y-2 border-dashed border-yellow-350 dark:border-slate-800 py-3 my-3">
                <p className="text-xl sm:text-3.5xl font-black text-blue-950 dark:text-yellow-400 leading-none uppercase tracking-wide">
                  Digital India, Digital Services
                </p>
              </div>
              <h2 className="text-lg sm:text-2xl font-black text-blue-950 dark:text-slate-250 leading-tight uppercase">
                Your Trusted Digital Service Center
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-gray-750 dark:text-slate-350 max-w-xl mx-auto xl:mx-0 leading-relaxed italic">
                Our main focus is to render quick, secure, and customer-friendly digital services under expert guidance.
              </p>
            </div>

            {/* Quick trust summary checkmarks */}
            <div className="flex flex-wrap justify-center xl:justify-start gap-3 pt-2">
              <div className="flex flex-col items-center bg-blue-50/50 dark:bg-slate-900 border-2 border-blue-105 dark:border-slate-800 px-4 py-2.5 rounded-xl shadow-xs text-center">
                <div className="flex items-center space-x-1.5 font-bold text-xs text-blue-955 dark:text-slate-200 uppercase">
                  <ShieldCheck size={14} className="text-blue-900 dark:text-blue-400 shrink-0" />
                  <span>100% Secured</span>
                </div>
              </div>
              <div className="flex flex-col items-center bg-red-50/50 dark:bg-slate-900 border-2 border-red-105 dark:border-slate-800 px-4 py-2.5 rounded-xl shadow-xs text-center">
                <div className="flex items-center space-x-1.5 font-bold text-xs text-red-955 dark:text-slate-200 uppercase">
                  <Zap size={14} className="text-red-650 dark:text-red-400 shrink-0" />
                  <span>Instant Receipt</span>
                </div>
              </div>
            </div>

            {/* HOME BUTTON SERVICE MIDDLE SET - Quick central short controllers */}
            <div className="flex justify-center xl:justify-start items-center gap-3 py-3 w-full max-w-md mx-auto xl:mx-0">
              <button 
                onClick={() => scrollToSection("home")}
                className="px-5 py-2.5 bg-blue-900 dark:bg-blue-800 hover:bg-blue-850 dark:hover:bg-blue-700 text-white rounded-2xl text-xs font-black uppercase tracking-wider shadow-xs transition-transform hover:scale-[1.03] flex items-center space-x-2 border-2 border-yellow-250 dark:border-slate-700 cursor-pointer"
              >
                <span>🏠 Home Button</span>
              </button>
              <button 
                onClick={() => scrollToSection("services")}
                className="px-5 py-2.5 bg-yellow-450 hover:bg-yellow-500 text-blue-955 rounded-2xl text-xs font-black uppercase tracking-wider shadow-xs transition-transform hover:scale-[1.03] flex items-center space-x-2 border border-blue-900/10 cursor-pointer"
              >
                <span>🛠️ Services Button</span>
              </button>
            </div>

            {/* Action Buttons representing prompt requirement */}
            <div className="flex flex-col sm:flex-row justify-center xl:justify-start gap-4 pt-4">
              {/* Button 1: Call Now */}
              <a
                href="tel:7908649537"
                className="group relative px-6 py-4.5 bg-blue-700 hover:bg-blue-800 text-white rounded-3xl text-left shadow-lg shadow-blue-150 active:scale-95 transition-all duration-200 flex items-center space-x-3.5 border-2 border-yellow-205"
              >
                <div className="p-2 bg-white/20 rounded-full">
                  <Phone size={18} className="animate-bounce" />
                </div>
                <div>
                  <span className="text-xs uppercase font-extrabold block text-yellow-300">Call Mobile Helpline</span>
                  <span className="block text-[13px] font-mono font-bold mt-0.5">7908649537</span>
                </div>
              </a>

              {/* Button 2: WhatsApp Now */}
              <a
                href="https://wa.me/917908649537?text=Hello%20DWIP%20DIGITAL%20POINT%20I%20want%20to%20apply%20for%2520service"
                target="_blank"
                rel="referrer"
                className="group relative px-6 py-4.5 bg-green-600 hover:bg-green-700 text-white rounded-3xl text-left shadow-lg shadow-green-150 active:scale-95 transition-all duration-200 flex items-center space-x-3.5 border-2 border-yellow-205"
              >
                <div className="p-2 bg-white/20 rounded-full">
                  <MessageSquare size={18} />
                </div>
                <div>
                  <span className="text-xs uppercase font-extrabold block text-yellow-250 font-sans font-black">Contact via WhatsApp</span>
                  <span className="block text-[13px] font-mono font-bold mt-0.5">7908649537</span>
                </div>
              </a>
            </div>

          </div>

          {/* Hero Right Visual Column - Custom graphical representation (5 columns) */}
          <div className="lg:col-span-12 xl:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] bg-white dark:bg-slate-900 border border-yellow-101 dark:border-slate-800 rounded-3xl p-6 shadow-md border-b-8 border-b-blue-900">
              
              <div className="space-y-4">
                {/* Simulated Digital India Outlet Badge details */}
                <div className="bg-gradient-to-r from-blue-950 to-blue-900 text-white p-4 rounded-2xl text-center shadow-inner relative overflow-hidden">
                  <div className="absolute -left-6 -bottom-6 w-16 h-16 bg-white/5 rounded-full"></div>
                  <Building2 size={14} className="mx-auto text-yellow-300 mb-1" />
                  <span className="text-[10px] font-bold block uppercase tracking-wider text-yellow-200">OFFICIAL SERVICE COUNTER</span>
                  <span className="text-lg font-bold block tracking-tight font-sans">PAN CARD APPLY</span>
                </div>

                {/* Successful Transaction Rate */}
                <div className="p-3 bg-slate-50/50 dark:bg-slate-950/60 rounded-xl border border-slate-105 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="text-emerald-600 dark:text-emerald-400 w-4 h-4" />
                    <span className="text-xs font-bold text-gray-700 dark:text-slate-300">Successful Transaction Rate</span>
                  </div>
                  <span className="text-xs font-bold font-mono text-teal-850 dark:text-emerald-405 bg-white dark:bg-slate-900 px-2 py-1 rounded-md border border-slate-205 dark:border-slate-850">
                    100%
                  </span>
                </div>

                {/* Standard Address Banner info card representation */}
                <div className="p-4 bg-blue-50/30 dark:bg-slate-950/40 rounded-2xl border border-blue-100 dark:border-slate-800 text-xs">
                  <span className="text-blue-95 dark:text-yellow-450 tracking-wide font-black uppercase text-[10px] block mb-1">📍 Outlet Location</span>
                  <span className="text-gray-650 dark:text-slate-350 leading-snug font-semibold block">
                    Vill: Kholta, Dist: Cooch Behar, West Bengal. PIN: 736121
                  </span>
                  <button 
                    onClick={() => scrollToSection("contact")}
                    className="text-blue-900 dark:text-yellow-405 font-bold mt-2.5 flex items-center space-x-1 hover:underline text-[11px] cursor-pointer"
                  >
                    <span>View Map Directions</span>
                    <ArrowRight size={12} />
                  </button>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Services Section (Grid with modular expandable cards) */}
      <section id="services" className="py-20 bg-[#fdfcfb] dark:bg-slate-900 border-b-2 border-yellow-250 dark:border-slate-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Heading */}
          <div className="text-center mb-16">
            <span className="text-xs uppercase font-extrabold tracking-widest text-red-655 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border-2 border-red-200 dark:border-red-900/60 px-4 py-1.5 rounded-full shadow-xs">
              OUR DECLARED TASKS
            </span>
            <h2 className="text-3xl sm:text-4xl font-black font-sans text-blue-955 dark:text-white mt-5 tracking-tight uppercase leading-none">
              Featured Digital Services
            </h2>
            <p className="text-sm text-gray-550 dark:text-slate-350 mt-3 max-w-xl mx-auto font-bold">
              Affordable, secure & highly friendly assistant services tailored daily for your digital requirements.
            </p>
          </div>

          {/* Cards Grid layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesData.map((service) => (
              <ServiceCard 
                key={service.id} 
                service={service} 
                onCheckDocs={handleCheckDocsForService}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 4. Document Check & Search System Section */}
      <section className="bg-[#fdfcfb] dark:bg-slate-950 scroll-mt-20 transition-colors duration-200">
        <DocumentChecker 
          preselectedServiceId={preselectedServiceId} 
        />
      </section>

      {/* 5. About Us Section */}
      <section id="about" className="py-20 bg-[#fdfcfb] dark:bg-slate-900 border-b-2 border-yellow-250 dark:border-slate-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* About Left Text Box (7 columns) */}
            <div className="lg:col-span-12 xl:col-span-7 space-y-6">
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#000080] dark:text-yellow-400 bg-blue-50 dark:bg-slate-800 px-4 py-1.5 rounded-full border-2 border-blue-105 dark:border-slate-700 shadow-xs">
                About Our Enterprise
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-blue-955 dark:text-white tracking-tight uppercase">
                {t.aboutTitle}
              </h2>
              <p className="text-sm sm:text-base text-gray-650 dark:text-slate-305 leading-relaxed font-semibold text-justify">
                {t.aboutText}
              </p>

              {/* Dynamic Feature Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
                <div className="p-4 bg-blue-50/20 dark:bg-slate-950/40 rounded-2xl border-2 border-blue-105 dark:border-slate-800 shadow-xs">
                  <h4 className="text-xs sm:text-sm font-black text-blue-950 dark:text-white mb-1">
                    {t.aboutFeature1Title}
                  </h4>
                  <p className="text-3xs sm:text-xs text-gray-650 dark:text-slate-400 font-bold">
                    {t.aboutFeature1Desc}
                  </p>
                </div>

                <div className="p-4 bg-yellow-50/30 dark:bg-slate-950/40 rounded-2xl border-2 border-yellow-250 dark:border-slate-800 shadow-xs">
                  <h4 className="text-xs sm:text-sm font-black text-amber-850 dark:text-yellow-450 mb-1">
                    {t.aboutFeature2Title}
                  </h4>
                  <p className="text-3xs sm:text-xs text-gray-655 dark:text-slate-400 font-bold">
                    {t.aboutFeature2Desc}
                  </p>
                </div>

                <div className="p-4 bg-red-50/20 dark:bg-slate-950/40 rounded-2xl border-2 border-red-105 dark:border-slate-800 shadow-xs">
                  <h4 className="text-xs sm:text-sm font-black text-blue-900 dark:text-slate-200 mb-1">
                    {t.aboutFeature3Title}
                  </h4>
                  <p className="text-3xs sm:text-xs text-gray-650 dark:text-slate-400 font-bold">
                    {t.aboutFeature3Desc}
                  </p>
                </div>
              </div>
            </div>

            {/* About Right visual box (5 columns) */}
            <div className="lg:col-span-12 xl:col-span-5 bg-gradient-to-br from-yellow-50/50 to-amber-50/20 dark:from-slate-850 dark:to-slate-900/60 p-8 rounded-3xl border-2 border-yellow-200 dark:border-slate-800 flex flex-col justify-between space-y-6 relative overflow-hidden shadow-xs">
              <p className="text-base sm:text-lg font-bold text-blue-950 dark:text-yellow-450 font-serif italic text-center leading-relaxed">
                "Trustworthy digital initiatives, fast computerized receipt generations, and helpful village procedures for everyday households."
              </p>
              
              {/* DWIP SARKAR quote and sign */}
              <div className="border-t border-yellow-200/60 dark:border-slate-800 pt-4 flex justify-between items-center">
                <div>
                  <span className="text-xs text-gray-400 dark:text-slate-500 block font-bold leading-none uppercase">PROPRIETOR</span>
                  <span className="text-base font-bold text-blue-955 dark:text-white font-sans">DWIP SARKAR</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-red-650 bg-red-50 dark:bg-red-950/30 px-2 py-0.5 rounded-full font-bold">OPERATOR</span>
                  <span className="text-xs font-mono font-bold block text-gray-700 dark:text-slate-350 mt-1">7908649537</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Certificate & Approvals Section */}
      <section className="bg-[#fdfcfb] dark:bg-slate-950 transition-colors duration-200">
        <CertificateViewer />
      </section>

      {/* 7. FAQs Accordion Panel */}
      <section id="faq" className="py-20 bg-[#fdfcfb] dark:bg-slate-900 border-b-2 border-yellow-250 dark:border-slate-800 transition-colors duration-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs uppercase font-bold tracking-widest text-[#000080] dark:text-yellow-405 bg-blue-50 dark:bg-slate-800 px-3 py-1 rounded-full border border-blue-105 dark:border-slate-700">
              CUSTOMER UTILITIES FAQ
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-blue-955 dark:text-white tracking-tight mt-3">
              Frequently Answered Questions
            </h2>
          </div>

          <div className="space-y-3.5">
            {faqsData.map((faq, idx) => {
              const q = faq.questionEn;
              const a = faq.answerEn;
              const isOpen = activeFaq === idx;

              return (
                <div 
                  key={idx}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-150 dark:border-slate-800 overflow-hidden shadow-3xs"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left px-5 py-4 focus:outline-none hover:bg-slate-50 dark:hover:bg-slate-800 flex justify-between items-center transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-bold text-blue-955 dark:text-white leading-snug">
                      {q}
                    </span>
                    <ChevronDown 
                      size={16} 
                      className={`text-gray-400 dark:text-slate-450 transition-transform duration-300 shrink-0 ml-3 ${isOpen ? "rotate-180 text-blue-900 dark:text-amber-500" : ""}`} 
                    />
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-slate-50 dark:border-slate-800 px-5 py-4 bg-amber-50/15 dark:bg-slate-950/45 text-xs text-gray-650 dark:text-slate-350 leading-relaxed font-semibold">
                          {a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 8. Contact Section (Inquiry Forms, Call, WhatsApp Buttons & Embed maps locator) */}
      <section className="scroll-mt-20">
        <ContactSection />
      </section>

      {/* 9. Footer (Consistent elements as explicitly requested) */}
      <footer className="bg-blue-950 text-white pt-12 pb-6 border-t border-blue-900 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-blue-900/60 items-start">
            
            {/* Title & info box (5 columns) */}
            <div className="md:col-span-5 space-y-4">
              <span className="text-lg sm:text-2xl font-black text-white tracking-wide block">
                DWIP <span className="text-red-500">DIGITAL</span> POINT
              </span>
              <p className="text-xs text-yellow-500 font-bold tracking-wider uppercase">
                COMMON SERVICE CENTER CSP POINT
              </p>
              <p className="text-xs text-gray-300 leading-relaxed font-medium">
                Our main objective is making digital procedures highly accessible, reliable, transparent, and absolutely hassle-free for all local village citizens.
              </p>
            </div>

            {/* Quick Link offsets (3 columns) */}
            <div className="md:col-span-3 space-y-3">
              <span className="text-xs font-bold text-yellow-500 uppercase tracking-widest block">
                QUICK JUMP
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-gray-305">
                <button onClick={() => scrollToSection("home")} className="text-left py-0.5 hover:text-white hover:underline transition-all cursor-pointer">Home</button>
                <button onClick={() => scrollToSection("services")} className="text-left py-0.5 hover:text-white hover:underline transition-all cursor-pointer">Services</button>
                <button onClick={() => scrollToSection("checker")} className="text-left py-0.5 hover:text-white hover:underline transition-all cursor-pointer">Docs Checker</button>
                <button onClick={() => scrollToSection("certificates")} className="text-left py-0.5 hover:text-white hover:underline transition-all cursor-pointer">Licenses</button>
                <button onClick={() => scrollToSection("about")} className="text-left py-0.5 hover:text-white hover:underline transition-all cursor-pointer">About</button>
                <button onClick={() => scrollToSection("contact")} className="text-left py-0.5 hover:text-white hover:underline transition-all cursor-pointer">Contact</button>
              </div>
            </div>

            {/* Contact quick summaries (4 columns) */}
            <div className="md:col-span-4 space-y-3 text-xs leading-relaxed text-gray-300">
              <span className="text-xs font-bold text-yellow-500 uppercase tracking-widest block">
                OFFICE CONTACT
              </span>
              <div className="space-y-2">
                <p>
                  <span className="font-bold text-white block">Proprietor:</span>
                  <span>DWIP SARKAR</span>
                </p>
                <p>
                  <span className="font-bold text-white block">Mobile Helpline:</span>
                  <a href="tel:7908649537" className="font-mono text-yellow-500 font-bold block hover:underline">7908649537</a>
                </p>
                <p>
                  <span className="font-bold text-white block">Shop Business Hours:</span>
                  <span>11:00 AM - 08:00 PM (Monday to Saturday)</span>
                </p>
              </div>
            </div>

          </div>

          {/* Prompt specified strict footer content */}
          <div className="pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-405 text-center gap-4">
            <div className="space-y-1 sm:text-left">
              <p className="font-bold text-gray-200">
                DWIP DIGITAL POINT
              </p>
              <p className="text-[11px] text-yellow-505 font-bold italic">
                "Your Trusted Digital Service Center"
              </p>
            </div>
            
            <div className="space-y-1 sm:text-right font-semibold text-gray-400">
              <p>Copyright © 2026 DWIP DIGITAL POINT. All Rights Reserved.</p>
              <p className="text-[10px] text-gray-550">
                Authorized Digital India Service Point.
              </p>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating Smooth Back to Top Scroll Assist Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="back-to-top"
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 12 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            onClick={() => scrollToSection("home")}
            className="fixed bottom-6 right-6 p-3 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-2xl z-40 transition-colors border-2 border-yellow-300 pointer-events-auto cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-405"
            title="Scroll to Top"
            aria-label="Scroll to Top"
          >
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
