import { useState, useEffect } from "react";
import { Search, FileCheck2, Calculator, Info, MessageSquare, AlertCircle } from "lucide-react";
import { motion } from "motion/react";
import { ServiceItem } from "../types";
import { servicesData } from "../data/services";

interface DocumentCheckerProps {
  preselectedServiceId: string;
}

export default function DocumentChecker({ preselectedServiceId }: DocumentCheckerProps) {
  const [selectedId, setSelectedId] = useState(servicesData[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const [matchingServices, setMatchingServices] = useState<ServiceItem[]>(servicesData);

  // React to preselected id from service card click
  useEffect(() => {
    if (preselectedServiceId) {
      setSelectedId(preselectedServiceId);
      // Smooth scroll to checker
      const element = document.getElementById("checker");
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, [preselectedServiceId]);

  // Handle Search Input matching English title/description
  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    if (!val) {
      setMatchingServices(servicesData);
      return;
    }
    const filtered = servicesData.filter(s => 
      s.titleEn.toLowerCase().includes(val.toLowerCase()) || 
      s.descriptionEn.toLowerCase().includes(val.toLowerCase())
    );
    setMatchingServices(filtered);
    if (filtered.length > 0 && !filtered.some(f => f.id === selectedId)) {
      setSelectedId(filtered[0].id);
    }
  };

  const selectedService = servicesData.find(s => s.id === selectedId) || servicesData[0];

  const whatsappText = encodeURIComponent(
    `Hello, I'd like to book an appointment or consult regarding the required documents for "${selectedService.titleEn}" service.`
  );

  return (
    <div id="checker" className="bg-gradient-to-br from-yellow-50/50 via-[#fdfcfb] to-[#fdfcfb] dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 py-12 px-4 sm:px-6 lg:px-8 border-b-2 border-yellow-250 dark:border-slate-800 font-sans transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-10">
          <span className="text-xs uppercase font-extrabold tracking-widest text-red-655 dark:text-red-400 bg-red-50 dark:bg-red-950/45 px-4 py-1.5 rounded-full border-2 border-red-200 dark:border-red-950/50 inline-block shadow-xs">
            Document Assistant
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-blue-955 dark:text-white mt-4 leading-none select-none uppercase tracking-tight">
            Documents Required Assistant
          </h2>
          <p className="text-xs sm:text-sm text-gray-750 dark:text-slate-350 mt-3 max-w-2xl mx-auto font-medium leading-relaxed">
            Avoid multiple trips to the center! Select any service below to know exactly what documents you need to carry to process your work successfully.
          </p>
        </div>

        {/* Checker Grid Panel Container */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border-2 border-yellow-350 dark:border-slate-800 overflow-hidden grid grid-cols-1 md:grid-cols-12">
          
          {/* Left Column Guide: Dropdown/Selection & Quick Search List */}
          <div className="md:col-span-12 lg:col-span-5 bg-yellow-50/10 dark:bg-slate-950/20 border-r-2 border-yellow-250 dark:border-slate-800 p-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-black text-blue-955 dark:text-white uppercase tracking-tight mb-2.5 block leading-none">
                Select Service:
              </span>

              {/* Instant Search Bar */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search services..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs font-bold text-blue-955 dark:text-white placeholder-gray-400 focus:outline-none focus:border-yellow-405 transition-colors"
                />
              </div>

              {/* Match Indicator list */}
              <div className="space-y-1.5 max-h-[180px] sm:max-h-[220px] overflow-y-auto pr-1">
                {matchingServices.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedId(s.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-all flex flex-col border border-gray-100 dark:border-slate-800 cursor-pointer ${
                      s.id === selectedId 
                        ? "bg-blue-900 dark:bg-blue-800 text-white shadow-xs font-bold scale-[1.01]" 
                        : "bg-white dark:bg-slate-950 text-gray-755 dark:text-slate-300 hover:bg-yellow-50/40"
                    }`}
                  >
                    <span className="truncate uppercase tracking-tight text-[10px] font-black leading-tight">{s.titleEn}</span>
                  </button>
                ))}
                {matchingServices.length === 0 && (
                  <p className="text-xs text-gray-450 italic text-center py-4">
                    No matching services found
                  </p>
                )}
              </div>
            </div>

            {/* Micro warning or notice display */}
            <div className="mt-8 bg-blue-50/50 dark:bg-slate-950/60 p-4 rounded-xl border border-blue-105 dark:border-slate-800 text-[11px] leading-relaxed text-blue-900 dark:text-slate-300 hidden lg:block">
              <div className="flex items-center space-x-1.5 mb-1.5 text-blue-955 dark:text-yellow-405 font-black">
                <Calculator size={13} />
                <span>Secure Validation Check</span>
              </div>
              <p className="font-bold text-blue-950 dark:text-slate-350">
                We operate with robust data protection rules. All biometric operations are performed under continuous user oversight and verified immediately with standard paper and digital logs.
              </p>
            </div>
          </div>

          {/* Right Column Detailed Panel */}
          <motion.div
            key={selectedService.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="md:col-span-12 lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              {/* Service Title */}
              <div className="mb-4">
                <span className="text-[9px] uppercase font-bold tracking-wider text-red-650 bg-red-50 dark:bg-red-950/30 px-2.5 py-0.5 rounded-full inline-block border border-red-105 dark:border-red-900">
                  {selectedService.id === "aeps" || selectedService.id === "digital-banking" ? "FINANCIAL SERVICES" : "ONLINE WEB SERVICES"}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-blue-955 dark:text-white mt-1.5 pb-1.5 border-b border-yellow-50 dark:border-slate-800 leading-tight">
                  <span className="block text-[16px] sm:text-[19px] font-black uppercase text-blue-950 dark:text-white">{selectedService.titleEn}</span>
                </h3>
                <p className="text-xs text-gray-650 dark:text-slate-300 mt-2 font-medium leading-relaxed leading-normal">
                  {selectedService.descriptionEn}
                </p>
              </div>

              {/* Required Documents List */}
              <div className="mb-6">
                <h4 className="text-xs font-extrabold text-blue-900 dark:text-slate-200 uppercase tracking-tight mb-2.5 flex items-center space-x-1">
                  <span className="w-1.5 h-3 bg-red-650 inline-block rounded-xs"></span>
                  <span>Required Documents:</span>
                </h4>
                <div className="bg-yellow-50/45 dark:bg-slate-950/60 p-4 rounded-xl border border-yellow-105 dark:border-slate-800 space-y-2.5">
                  {selectedService.documentsEn.map((docEn, idx) => {
                    return (
                      <div key={idx} className="flex items-start space-x-2 text-xs border-b border-gray-100/30 dark:border-slate-850/40 pb-2 last:border-0 last:pb-0">
                        <FileCheck2 className="text-emerald-600 w-4 h-4 shrink-0 mt-0.5" />
                        <span className="block text-gray-800 dark:text-slate-250 font-bold leading-tight">{docEn}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Estimates - Fee & charges */}
              <div className="bg-amber-50/70 dark:bg-slate-955/50 p-4 rounded-xl border border-amber-100/80 dark:border-slate-800 mb-3 flex flex-col sm:flex-row sm:justify-between sm:items-center">
                <span className="text-[10px] font-bold text-amber-800 dark:text-yellow-450 uppercase tracking-wider block mb-1 sm:mb-0">
                  Service Fee / Charges:
                </span>
                <span className="text-xs sm:text-sm font-black text-blue-955 dark:text-slate-100 block leading-tight sm:text-right sm:max-w-[70%]">
                  {selectedService.feeEn}
                </span>
              </div>

              {/* Estimates - Speed rate only */}
              <div className="bg-slate-50 dark:bg-slate-955/60 p-4 rounded-xl border border-slate-100 dark:border-slate-800 mb-4 flex justify-between items-center text-xs font-semibold">
                <span className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                  Processing Speed:
                </span>
                <span className="text-xs sm:text-sm font-black text-blue-950 dark:text-slate-100 block leading-tight">
                  {selectedService.processingTimeEn}
                </span>
              </div>
            </div>

            {/* Quick Action links */}
            <div className="space-y-3">
              <div className="flex items-start space-x-1.5 text-[10px] text-yellow-750 dark:text-yellow-405 font-medium leading-normal">
                <AlertCircle size={12} className="shrink-0 mt-0.5 text-yellow-605 dark:text-yellow-450" />
                <span>* Please bring original documents with you to the cabin if possible. Clear screenshot references or scans shared over web channels are also fully applicable.</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 pt-1 font-sans">
                <a
                  href={`https://wa.me/917908649537?text=${whatsappText}`}
                  target="_blank"
                  rel="referrer"
                  className="flex-grow py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all text-center flex flex-col justify-center items-center shadow-xs"
                >
                  <span className="text-[11px] uppercase font-extrabold leading-tight flex items-center space-x-1.5 justify-center">
                    <MessageSquare size={12} />
                    <span>Inquire via WhatsApp</span>
                  </span>
                </a>
                <a
                  href="tel:7908649537"
                  className="py-3 px-5 border-2 border-blue-900 dark:border-slate-700 text-blue-955 dark:text-white hover:bg-blue-50 dark:hover:bg-slate-800 bg-white dark:bg-slate-900 rounded-xl text-xs font-bold transition-all text-center flex flex-col justify-center items-center cursor-pointer"
                >
                  <span className="text-[11px] uppercase font-extrabold leading-tight">Call Mobile Operator</span>
                </a>
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </div>
  );
}
