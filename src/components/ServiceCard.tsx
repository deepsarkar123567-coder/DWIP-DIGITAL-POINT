import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Fingerprint, 
  CreditCard, 
  Contact, 
  Smartphone, 
  Zap, 
  FileText, 
  Award, 
  Building2,
  ChevronDown,
  ChevronUp,
  Clock,
  Coins,
  FileCheck2,
  MessageSquare,
  Sparkles
} from "lucide-react";
import { ServiceItem } from "../types";

interface ServiceCardProps {
  key?: string;
  service: ServiceItem;
  onCheckDocs: (serviceId: string) => void;
}

export default function ServiceCard({ service, onCheckDocs }: ServiceCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Map icon names to Lucide icon components
  const renderIcon = (iconName: string) => {
    const iconClass = "w-8 h-8 text-blue-900 dark:text-yellow-450 transition-transform duration-300 group-hover:scale-110";
    switch (iconName) {
      case "Fingerprint":
        return <Fingerprint className={iconClass} />;
      case "CreditCard":
        return <CreditCard className={iconClass} />;
      case "Contact":
        return <Contact className={iconClass} />;
      case "Smartphone":
        return <Smartphone className={iconClass} />;
      case "Zap":
        return <Zap className={iconClass} />;
      case "FileText":
        return <FileText className={iconClass} />;
      case "Award":
        return <Award className={iconClass} />;
      case "Building2":
        return <Building2 className={iconClass} />;
      default:
        return <FileCheck2 className={iconClass} />;
    }
  };

  const title = service.titleEn;
  const description = service.descriptionEn;
  const documents = service.documentsEn;
  const fee = service.feeEn;
  const time = service.processingTimeEn;

  // Build descriptive WhatsApp template text for direct message
  const whatsappText = encodeURIComponent(
    `Hello, I want to inquire about or apply for "${service.titleEn}" service at DWIP DIGITAL POINT.`
  );

  // Define Theme Colors based on service id for a highly curated High Density aesthetic feel
  let themeClasses = "border-blue-200/80 bg-blue-50/15 hover:border-blue-400 hover:bg-blue-50/25 dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-slate-755";
  let badgeClasses = "bg-blue-50 text-blue-900 border border-blue-200 dark:bg-slate-800 dark:text-blue-300 dark:border-slate-700";
  let iconBackground = "from-blue-50 to-blue-100 border-blue-200 dark:from-slate-850 dark:to-slate-800 dark:border-slate-700";

  if (service.id === "pan") {
    themeClasses = "border-red-200/80 bg-red-50/15 hover:border-red-400 hover:bg-red-50/25 dark:border-slate-850/60 dark:bg-slate-900/30 dark:hover:border-slate-700";
    badgeClasses = "bg-red-50 text-red-750 border border-red-200 dark:bg-slate-800 dark:text-red-400 dark:border-slate-700";
    iconBackground = "from-red-50 to-red-100 border-red-200 dark:from-slate-850 dark:to-slate-800 dark:border-slate-750";
  } else if (service.id === "aadhaar-pvc") {
    themeClasses = "border-yellow-300/80 bg-yellow-50/15 hover:border-yellow-400 hover:bg-yellow-50/25 dark:border-slate-850/65 dark:bg-slate-900/30 dark:hover:border-slate-700";
    badgeClasses = "bg-yellow-50 text-amber-850 border border-yellow-300 dark:bg-slate-800 dark:text-yellow-400 dark:border-slate-700";
    iconBackground = "from-yellow-50 to-yellow-105 border-yellow-300 dark:from-slate-850 dark:to-slate-800 dark:border-slate-700";
  } else if (service.id === "recharge") {
    themeClasses = "border-green-200/80 bg-green-50/15 hover:border-green-400 hover:bg-green-50/25 dark:border-slate-850/60 dark:bg-slate-900/30 dark:hover:border-slate-705";
    badgeClasses = "bg-green-50 text-green-750 border border-green-200 dark:bg-slate-800 dark:text-green-400 dark:border-slate-700";
    iconBackground = "from-green-50 to-green-100 border-green-200 dark:from-slate-850 dark:to-slate-800 dark:border-slate-700";
  } else if (service.id === "electricity-bill") {
    themeClasses = "border-purple-200/80 bg-purple-50/15 hover:border-purple-400 hover:bg-purple-50/25 dark:border-slate-850/60 dark:bg-slate-900/30 dark:hover:border-slate-705";
    badgeClasses = "bg-purple-50 text-purple-750 border border-purple-200 dark:bg-slate-800 dark:text-purple-400 dark:border-slate-700";
    iconBackground = "from-purple-50 to-purple-100 border-purple-200 dark:from-slate-850 dark:to-slate-800 dark:border-slate-700";
  } else if (service.id === "form-fill-up") {
    themeClasses = "border-orange-200/80 bg-orange-50/15 hover:border-orange-400 hover:bg-orange-50/25 dark:border-slate-850/60 dark:bg-slate-900/30 dark:hover:border-slate-705";
    badgeClasses = "bg-orange-50 text-orange-750 border border-orange-200 dark:bg-slate-800 dark:text-orange-400 dark:border-slate-700";
    iconBackground = "from-orange-50 to-orange-100 border-orange-200 dark:from-slate-850 dark:to-slate-800 dark:border-slate-700";
  } else if (service.id === "govt-schemes") {
    themeClasses = "border-cyan-200/80 bg-cyan-50/15 hover:border-cyan-400 hover:bg-cyan-50/25 dark:border-slate-850/60 dark:bg-slate-900/30 dark:hover:border-slate-705";
    badgeClasses = "bg-cyan-50 text-cyan-750 border border-cyan-200 dark:bg-slate-800 dark:text-cyan-400 dark:border-slate-705";
    iconBackground = "from-cyan-50 to-cyan-100 border-cyan-200 dark:from-slate-850 dark:to-slate-800 dark:border-slate-700";
  } else if (service.id === "digital-banking") {
    themeClasses = "border-indigo-200/80 bg-indigo-50/15 hover:border-indigo-400 hover:bg-indigo-50/25 dark:border-slate-850/60 dark:bg-slate-900/30 dark:hover:border-slate-705";
    badgeClasses = "bg-indigo-50 text-indigo-750 border border-indigo-250 dark:bg-slate-800 dark:text-indigo-400 dark:border-slate-700";
    iconBackground = "from-indigo-50 to-indigo-100 border-indigo-200 dark:from-slate-850 dark:to-slate-800 dark:border-slate-700";
  }

  return (
    <div 
      className={`group rounded-2xl border-2 transition-all duration-300 dark:bg-slate-950/40 ${themeClasses} ${
        isExpanded 
          ? "ring-2 ring-blue-900/10 dark:ring-slate-800 shadow-lg scale-[1.02]" 
          : "hover:shadow-md"
      }`}
    >
      <div className="p-6">
        {/* Top Header Row */}
        <div className="flex items-start space-x-4">
          <div className={`p-3 bg-gradient-to-br ${iconBackground} rounded-xl border-2 shadow-inner transition-all`}>
            {renderIcon(service.iconName)}
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-1 mb-1.5">
              <span className={`text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full inline-block ${badgeClasses}`}>
                {service.id === "aeps" || service.id === "digital-banking" ? "FINANCIAL" : "DIGITAL SEVA"}
              </span>
              {service.id === "aeps" && (
                <span className="text-[10px] font-bold text-teal-700 bg-teal-50 dark:bg-teal-950/45 px-2.5 py-0.5 rounded-full inline-flex items-center space-x-1 border border-teal-200 dark:border-teal-900">
                  <Sparkles size={8} />
                  <span>INSTANT CASH</span>
                </span>
              )}
            </div>
            <h3 className="transition-colors group-hover:text-blue-900 dark:group-hover:text-yellow-400 font-sans leading-tight">
              <span className="text-[14px] sm:text-[16px] font-black uppercase text-blue-955 dark:text-white tracking-tight block">{title}</span>
            </h3>
          </div>
        </div>

        {/* Short info */}
        <div className="mt-3.5 text-xs sm:text-xs leading-relaxed text-gray-655 dark:text-slate-350 font-medium">
          <span className="block text-gray-750 dark:text-slate-300 font-bold leading-normal">{description}</span>
        </div>

        {/* Main interactive expanding trigger */}
        <div className="mt-5 flex items-center justify-between pt-4 border-t border-yellow-50 dark:border-slate-850">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-start text-left text-xs font-bold text-blue-900 dark:text-slate-300 hover:text-red-700 dark:hover:text-amber-500 transition-colors cursor-pointer"
          >
            <div>
              <span className="block uppercase tracking-tight text-[10px] font-black">{isExpanded ? "Close Info" : "View Details"}</span>
            </div>
            {isExpanded ? <ChevronUp size={13} className="ml-1 mt-0.5" /> : <ChevronDown size={13} className="ml-1 mt-0.5" />}
          </button>

          <button
            onClick={() => onCheckDocs(service.id)}
            className="text-xs font-bold text-yellow-850 bg-yellow-50 dark:bg-slate-850 hover:bg-yellow-100/80 px-2.5 py-1 rounded-lg transition-all border border-yellow-205 dark:border-slate-700 cursor-pointer text-left"
          >
            <span className="block text-[10px] uppercase font-bold text-right leading-none dark:text-yellow-405">Check Docs</span>
          </button>
        </div>

        {/* Expanded Info container with nice styling */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: "easeInOut" }}
              className="mt-4 pt-4 border-t border-gray-100 dark:border-slate-800 space-y-4 overflow-hidden"
            >
              {/* Documents */}
              <div>
                <h4 className="text-xs font-bold text-blue-955 dark:text-white uppercase tracking-wider mb-2 flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-650"></span>
                  <span>Required Documents:</span>
                </h4>
                <ul className="space-y-2 pl-2">
                  {documents.map((docEn, idx) => {
                    return (
                      <li key={idx} className="text-[11px] text-gray-650 dark:text-slate-350 flex items-start space-x-1.5 border-b border-gray-100/30 dark:border-slate-850 pb-1.5 last:border-0 last:pb-0">
                        <span className="text-red-500 font-bold select-none mt-0.5">•</span>
                        <div>
                          <span className="block text-gray-750 dark:text-slate-205 font-bold leading-tight">{docEn}</span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Processing rate only */}
              <div className="bg-amber-50/60 dark:bg-slate-950/60 p-2.5 rounded-xl border border-amber-100/70 dark:border-slate-850 flex justify-between items-center">
                <span className="text-[10px] font-bold text-amber-800 dark:text-yellow-450 uppercase tracking-wider flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600 inline-block"></span>
                  <span>Service Fee / Charges:</span>
                </span>
                <span className="text-xs font-black text-blue-955 dark:text-slate-100 text-right max-w-[60%]">
                  {fee}
                </span>
              </div>

              {/* Processing rate only */}
              <div className="bg-slate-50 dark:bg-slate-950/70 p-2.5 rounded-xl border border-slate-100 dark:border-slate-850 flex justify-between items-center">
                <span className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider flex items-center space-x-1">
                  <Clock size={11} className="text-red-500" />
                  <span>Processing Speed:</span>
                </span>
                <span className="text-xs font-black text-blue-955 dark:text-slate-100">
                  {time}
                </span>
              </div>

              {/* Quick action WhatsApp for this service */}
              <div className="pt-2">
                <a
                  href={`https://wa.me/917908649537?text=${whatsappText}`}
                  target="_blank"
                  rel="referrer"
                  className="w-full flex flex-col justify-center items-center py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl relative overflow-hidden active:scale-95 transition-all text-center border border-yellow-250/20 shadow-sm"
                >
                  <div className="flex items-center space-x-1.5 leading-none">
                    <MessageSquare size={12} />
                    <span className="text-[11px] uppercase font-bold tracking-wide">Order this Service</span>
                  </div>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
