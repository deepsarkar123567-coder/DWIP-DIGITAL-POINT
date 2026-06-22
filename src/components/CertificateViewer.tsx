import { useState, useRef } from "react";
import { ShieldCheck, Eye, X, Check, FileCheck, Award, Printer, ZoomIn } from "lucide-react";

export default function CertificateViewer() {
  const [isZoomed, setIsZoomed] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const printContent = printRef.current?.innerHTML;
    const windowUrl = "about:blank";
    const uniqueName = new Date().getTime();
    const printWindow = window.open(windowUrl, uniqueName.toString(), "left=50,top=50,width=800,height=900");
    
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>BC Certificate - DWIP SARKAR</title>
            <script src="https://cdn.tailwindcss.com"></script>
            <style>
              @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,600;0,700;1,400&display=swap');
              body {
                font-family: 'Inter', sans-serif;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
              }
              .serif-title {
                font-family: 'Playfair Display', serif;
              }
            </style>
          </head>
          <body class="bg-white p-4">
            <div class="max-w-[800px] mx-auto">
              ${printContent}
            </div>
            <script>
              window.onload = function() {
                window.print();
                setTimeout(() => { window.close(); }, 500);
              };
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    } else {
      alert("Please allow popups to print the certificate.");
    }
  };

  return (
    <div id="certificates" className="py-16 bg-[#FDFCFB] shrink-0 font-sans border-b-2 border-yellow-250">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center space-x-1.5 bg-blue-50 text-blue-900 border border-blue-200 px-3.5 py-1.5 rounded-full text-xs font-bold leading-none mb-3">
            <ShieldCheck size={14} className="text-blue-900 animate-pulse" />
            <span className="uppercase tracking-wider">OFFICIAL CORRESPONDENT LICENSE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-blue-950 tracking-tight uppercase">
            Business Correspondent Certificate
          </h2>
          <p className="text-sm text-gray-500 mt-2 max-w-2xl mx-auto font-medium">
            DWIP DIGITAL POINT is operated by verified agent DWIP SARKAR, fully authorized by IndusInd Bank and Nearby Technologies to process secure digital financial services.
          </p>
        </div>

        {/* Action Buttons above certificate */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <button
            onClick={() => setIsZoomed(true)}
            className="px-5 py-2.5 bg-blue-900 hover:bg-blue-950 text-white rounded-xl text-xs font-bold transition-all flex items-center space-x-2 shadow-sm cursor-pointer"
          >
            <ZoomIn size={14} />
            <span>View Fullscreen & Detail</span>
          </button>
          <button
            onClick={handlePrint}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all flex items-center space-x-2 shadow-sm cursor-pointer"
          >
            <Printer size={14} />
            <span>Print / Download PDF</span>
          </button>
        </div>

        {/* Certificate Rendering Container - Scaled beautiful mock for preview */}
        <div className="relative max-w-2xl mx-auto shadow-2xl rounded-3xl overflow-hidden border-2 border-gray-150 bg-white transition-all duration-300 hover:scale-[1.01]">
          
          {/* Outer Zoom Hint */}
          <div 
            onClick={() => setIsZoomed(true)} 
            className="cursor-zoom-in"
            title="Click to Zoom Certificate"
          >
            {/* The Certificate contents */}
            <div ref={printRef} className="bg-white p-6 sm:p-10 relative select-none text-gray-900 font-sans print:p-8">
              
              {/* TOP WAVE DESIGN Exactly replicating the upload */}
              <div className="absolute top-0 left-0 right-0 h-8 overflow-hidden pointer-events-none flex flex-col justify-start">
                <div className="w-full h-4 bg-gradient-to-r from-emerald-500 via-blue-600 to-emerald-600"></div>
                <div className="w-full h-2 bg-gradient-to-r from-blue-700 via-teal-500 to-blue-800 opacity-60"></div>
              </div>

              {/* Decorative rounded accents on top left and right */}
              <div className="absolute top-0 left-0 w-32 h-16 rounded-br-full bg-gradient-to-br from-emerald-500/20 to-transparent pointer-events-none"></div>
              <div className="absolute top-0 right-0 w-32 h-16 rounded-bl-full bg-gradient-to-bl from-blue-500/20 to-transparent pointer-events-none"></div>

              {/* Inner frame borders */}
              <div className="absolute inset-4 sm:inset-6 border-[3px] border-double border-gray-200/80 rounded-2xl pointer-events-none"></div>
              
              {/* Content Box */}
              <div className="relative z-10 pt-4 px-2 sm:px-6 pb-4">
                
                {/* Header Logos */}
                <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-5">
                  
                  {/* PayNearby Logo Side */}
                  <div className="flex items-center space-x-1.5 sm:space-x-2">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-blue-900 flex items-center justify-center p-1.5 shadow-sm">
                      <svg className="w-full h-full text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <div className="leading-none text-left">
                      <div className="font-extrabold text-[15px] sm:text-[18px] text-blue-900 tracking-tight flex items-center space-x-0.5">
                        <span>Pay</span>
                        <span className="text-emerald-500">Nearby</span>
                      </div>
                      <div className="text-[7px] sm:text-[8px] font-bold text-gray-500 italic mt-0.5 tracking-wider uppercase">
                        Zidd aage badhne ki
                      </div>
                    </div>
                  </div>

                  {/* IndusInd Bank Logo Side */}
                  <div className="text-right">
                    <div className="font-serif font-bold text-[16px] sm:text-[20px] text-red-800 tracking-tight">
                      IndusInd Bank
                    </div>
                    <div className="text-[7px] sm:text-[8px] font-bold text-red-800/80 tracking-widest uppercase text-right leading-none mt-0.5">
                      Aaage badhne ka jazba
                    </div>
                  </div>

                </div>

                {/* Certificate main title */}
                <div className="text-center mb-6">
                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-blue-900 font-sans uppercase">
                    CERTIFICATE
                  </h1>
                  <p className="text-[11px] sm:text-[13px] font-black text-gray-600 uppercase tracking-widest mt-1">
                    of Business Correspondent Agent
                  </p>
                  
                  {/* Little central divider bar */}
                  <div className="w-24 h-[1.5px] bg-gradient-to-r from-transparent via-blue-900 to-transparent mx-auto mt-2"></div>
                </div>

                {/* Certification content statements */}
                <div className="text-center space-y-4 max-w-xl mx-auto text-xs sm:text-[13px] text-gray-700 leading-relaxed">
                  <p className="font-semibold text-gray-550 my-1 font-serif italic text-sm">
                    This is to certify that
                  </p>

                  <div className="py-2 inline-block border-b border-dashed border-gray-300 px-8">
                    <span className="text-base sm:text-xl font-black text-blue-950 uppercase tracking-wide block">
                      DWIP SARKAR
                    </span>
                  </div>

                  <p className="font-semibold text-gray-550 my-1 font-serif italic text-sm">
                    having place of operation at
                  </p>

                  <div className="py-1">
                    <span className="text-xs sm:text-sm font-bold text-gray-800 block text-center leading-snug">
                      Kholta, West Bengal 736121, India
                    </span>
                    <span className="text-[10px] text-gray-500 font-semibold block mt-1 tracking-wider italic">
                      Kholta - Salbari
                    </span>
                  </div>

                  <p className="text-[11px] sm:text-[12.5px] text-gray-650 leading-relaxed font-medium text-justify px-2 sm:px-4 mt-4">
                    has been appointed as Business Correspondent Agent (BCA) of <span className="font-bold text-blue-900">IndusInd Bank Ltd.</span> through <span className="font-semibold">Nearby Technologies Pvt. Ltd.</span> who is a Business Correspondent (BC) of the Bank. The agent has been authorised to act as BCA for Domestic Money Transfer (DMT) and/or Aadhaar Enabled Payment Systems (AePS) valid till <span className="font-bold text-emerald-700 whitespace-nowrap">31 March 2027</span>.
                  </p>
                </div>

                {/* Grid for parameters exactly following original layout */}
                <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-gray-100 text-left">
                  <div className="space-y-1.5 font-sans">
                    <p className="text-[10px] sm:text-xs text-gray-600 font-semibold">
                      Pan No: <span className="font-mono font-bold text-gray-900">UFIPS5516G</span>
                    </p>
                    <p className="text-[10px] sm:text-xs text-gray-600 font-semibold">
                      BCA Certificate Issue No: <span className="font-mono font-bold text-gray-900">7908649537</span>
                    </p>
                  </div>
                  <div className="text-right flex flex-col justify-between items-end">
                    <span className="text-[10px] sm:text-xs font-bold text-gray-700 block">
                      For Nearby Technologies
                    </span>
                    <span className="text-[10px] sm:text-xs text-gray-650 font-semibold block mt-1.5">
                      BCA Code: <span className="font-mono font-bold text-gray-900">9499804</span>
                    </span>
                  </div>
                </div>

                {/* Footer seal verification info */}
                <div className="mt-8 pt-4 border-t border-gray-100 text-center relative flex flex-col items-center">
                  
                  {/* Floating Digital Approval Badge */}
                  <div className="flex items-center space-x-1 mb-2 bg-emerald-50 text-emerald-800 border border-emerald-150 px-2.5 py-0.5 rounded-full text-[9px] font-bold">
                    <Check size={11} className="text-emerald-600 stroke-[3.5]" />
                    <span>DIGITALLY VERIFIED ONLINE CSP PORTAL</span>
                  </div>

                  <p className="text-[9px] sm:text-[10px] text-gray-400 font-medium italic leading-normal max-w-lg mt-1">
                    IndusInd Bank Ltd has authorized Nearby Technologies to issue this certificate. This is a digital certificate and does not require any signature.
                  </p>
                </div>

              </div>

              {/* BOTTOM WAVE DESIGN Exactly replicating the upload */}
              <div className="absolute bottom-0 left-0 right-0 h-8 overflow-hidden pointer-events-none flex flex-col justify-end">
                <div className="w-full h-2 bg-gradient-to-r from-blue-700 via-teal-500 to-blue-800 opacity-60"></div>
                <div className="w-full h-4 bg-gradient-to-r from-emerald-500 via-blue-600 to-emerald-600"></div>
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* DETAILED DIALOG MODAL ZOOM */}
      {isZoomed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs animate-fade-in overflow-y-auto">
          <div className="relative bg-white w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl p-2 sm:p-5 my-8">
            
            {/* Close Button absolute */}
            <button 
              onClick={() => setIsZoomed(false)}
              className="absolute right-4 top-4 p-2 rounded-full bg-blue-900 text-white hover:bg-red-700 transition-colors z-20 shadow-md cursor-pointer"
              aria-label="Close License Modal"
            >
              <X size={18} />
            </button>

            {/* Simulated certificate page with high fidelity frame */}
            <div className="border-[12px] border-blue-900 rounded-2xl overflow-hidden bg-white p-5 sm:p-10 text-gray-900 relative">
              
              {/* TOP WAVE DESIGN Exactly replicating the upload */}
              <div className="absolute top-0 left-0 right-0 h-10 overflow-hidden pointer-events-none flex flex-col justify-start">
                <div className="w-full h-5 bg-gradient-to-r from-emerald-500 via-blue-600 to-emerald-600"></div>
                <div className="w-full h-2.5 bg-gradient-to-r from-blue-700 via-teal-500 to-blue-800 opacity-60"></div>
              </div>

              {/* Inner frame border */}
              <div className="absolute inset-5 sm:inset-8 border-[4px] border-double border-gray-200 rounded-xl pointer-events-none"></div>

              {/* Inner content scroll */}
              <div className="relative z-10 pt-4 px-2 sm:px-6 pb-4">
                
                {/* Header Logos */}
                <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-5">
                  <div className="flex items-center space-x-2">
                    <div className="w-10 h-10 rounded-xl bg-blue-900 flex items-center justify-center p-2 shadow-sm">
                      <svg className="w-full h-full text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <div className="leading-none text-left">
                      <div className="font-extrabold text-[18px] sm:text-[22px] text-blue-900 tracking-tight flex items-center space-x-0.5">
                        <span>Pay</span>
                        <span className="text-emerald-500">Nearby</span>
                      </div>
                      <div className="text-[8px] sm:text-[9px] font-bold text-gray-500 italic mt-0.5 tracking-wider uppercase">
                        Zidd aage badhne ki
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-serif font-bold text-[20px] sm:text-[24px] text-red-800 tracking-tight leading-none">
                      IndusInd Bank
                    </div>
                    <div className="text-[8px] sm:text-[9px] font-bold text-red-800/80 tracking-widest uppercase text-right leading-none mt-1">
                      Aaage badhne ka jazba
                    </div>
                  </div>
                </div>

                {/* main title */}
                <div className="text-center mb-8">
                  <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-blue-900 font-sans uppercase">
                    CERTIFICATE
                  </h1>
                  <p className="text-xs sm:text-sm font-extrabold text-gray-600 uppercase tracking-widest mt-2">
                    of Business Correspondent Agent
                  </p>
                  
                  <div className="w-32 h-[2px] bg-gradient-to-r from-transparent via-blue-900 to-transparent mx-auto mt-3"></div>
                </div>

                {/* statement */}
                <div className="text-center space-y-5 max-w-xl mx-auto text-xs sm:text-sm text-gray-750 leading-relaxed font-sans">
                  <p className="font-semibold text-gray-550 my-1 font-serif italic text-sm sm:text-base">
                    This is to certify that
                  </p>

                  <div className="py-2.5 inline-block border-b border-dashed border-gray-300 px-12">
                    <span className="text-xl sm:text-2.5xl font-black text-blue-950 uppercase tracking-wide block">
                      DWIP SARKAR
                    </span>
                  </div>

                  <p className="font-semibold text-gray-550 my-1 font-serif italic text-sm sm:text-base">
                    having place of operation at
                  </p>

                  <div className="py-2">
                    <span className="text-sm sm:text-base font-black text-gray-805 block text-center leading-snug">
                      Kholta, West Bengal 736121, India
                    </span>
                    <span className="text-[11px] text-gray-500 font-bold block mt-1.5 tracking-wider italic">
                      Kholta - Salbari
                    </span>
                  </div>

                  <p className="text-[12px] sm:text-[14px] text-gray-700 leading-relaxed font-medium text-justify px-2 sm:px-6 mt-6">
                    has been appointed as Business Correspondent Agent (BCA) of <span className="font-bold text-blue-900">IndusInd Bank Ltd.</span> through <span className="font-semibold">Nearby Technologies Pvt. Ltd.</span> who is a Business Correspondent (BC) of the Bank. The agent has been authorised to act as BCA for Domestic Money Transfer (DMT) and/or Aadhaar Enabled Payment Systems (AePS) valid till <span className="font-bold text-emerald-700 whitespace-nowrap">31 March 2027</span>.
                  </p>
                </div>

                {/* specifications */}
                <div className="grid grid-cols-2 gap-4 mt-12 pt-6 border-t border-gray-100 text-left">
                  <div className="space-y-2">
                    <p className="text-[11px] sm:text-xs text-gray-600 font-semibold">
                      Pan No: <span className="font-mono font-bold text-gray-900 text-xs sm:text-sm">UFIPS5516G</span>
                    </p>
                    <p className="text-[11px] sm:text-xs text-gray-600 font-semibold">
                      BCA Certificate Issue No: <span className="font-mono font-bold text-gray-900 text-xs sm:text-sm">7908649537</span>
                    </p>
                  </div>
                  <div className="text-right flex flex-col justify-between items-end">
                    <span className="text-[11px] sm:text-xs font-bold text-gray-700 block uppercase tracking-wide">
                      For Nearby Technologies
                    </span>
                    <span className="text-[11px] sm:text-xs text-gray-650 font-bold block mt-2">
                      BCA Code: <span className="font-mono font-bold text-gray-900 text-xs sm:text-sm">9499804</span>
                    </span>
                  </div>
                </div>

                {/* seal */}
                <div className="mt-10 pt-4 border-t border-gray-100 text-center relative flex flex-col items-center">
                  
                  {/* Floating Digital Seal badge */}
                  <div className="flex items-center space-x-1.5 mb-3 bg-emerald-50 text-emerald-800 border border-emerald-150 px-3 py-1 rounded-full text-[10px] font-bold shadow-xs">
                    <Check size={13} className="text-emerald-600 stroke-[3.5]" />
                    <span>DIGITALLY VERIFIED ONLINE CSP PORTAL</span>
                  </div>

                  <p className="text-[10px] sm:text-[11px] text-gray-400 font-bold italic leading-normal max-w-lg mt-1">
                    IndusInd Bank Ltd has authorized Nearby Technologies to issue this certificate. This is a digital certificate and does not require any signature.
                  </p>
                </div>

              </div>

              {/* BOTTOM WAVE DESIGN Exactly replicating the upload */}
              <div className="absolute bottom-0 left-0 right-0 h-10 overflow-hidden pointer-events-none flex flex-col justify-end">
                <div className="w-full h-2.5 bg-gradient-to-r from-blue-700 via-teal-500 to-blue-800 opacity-60"></div>
                <div className="w-full h-5 bg-gradient-to-r from-emerald-500 via-blue-600 to-emerald-600"></div>
              </div>

            </div>

            {/* Print and interaction buttons in Zoom */}
            <div className="mt-4 flex justify-between gap-3 px-2 pb-2">
              <button
                onClick={handlePrint}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all flex items-center space-x-2 cursor-pointer shadow-sm"
              >
                <Printer size={14} />
                <span>Print Certificate</span>
              </button>
              <button
                onClick={() => setIsZoomed(false)}
                className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                Close Zoom View
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
