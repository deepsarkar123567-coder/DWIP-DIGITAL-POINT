import { Phone, MessageSquare, MapPin, Clock, User } from "lucide-react";

export default function ContactSection() {
  return (
    <div id="contact" className="py-20 bg-gradient-to-b from-white to-[#fdfcfb] font-sans border-b-2 border-yellow-250">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title Grid */}
        <div className="text-center mb-12">
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#000080] bg-blue-50 px-4 py-1.5 rounded-full border-2 border-blue-100 shadow-xs">
            HOW TO REACH US
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-blue-955 tracking-tight mt-5 uppercase">
            Get In Touch & Visit Us
          </h2>
          <p className="text-sm text-gray-550 mt-3 max-w-2xl mx-auto font-bold leading-relaxed">
            Connect directly for express digital jobs, quick inquiries, or professional document guidance.
          </p>
        </div>

        {/* Centered Contacts Box */}
        <div className="max-w-xl mx-auto">
          
          {/* Contacts Info Frame Card */}
          <div className="bg-white border-[3px] border-yellow-200 rounded-3xl p-6 sm:p-10 shadow-md relative overflow-hidden">
            <div className="absolute right-0 top-0 w-36 h-36 bg-yellow-405/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute left-0 bottom-0 w-24 h-24 bg-blue-900/5 rounded-full blur-2xl pointer-events-none"></div>
            
            <h3 className="text-xl font-black text-blue-955 mb-6 pb-3 border-b-2 border-dashed border-yellow-200 uppercase tracking-wide text-center">
              CONTACT INFORMATION
            </h3>

            <div className="space-y-6">
              
              {/* Proprietor detail representation */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-red-50 rounded-2xl text-red-650 border border-red-105 shrink-0">
                  <User size={20} />
                </div>
                <div>
                  <span className="text-xs text-gray-400 font-extrabold block uppercase tracking-wider">Proprietor</span>
                  <span className="text-base font-bold text-blue-955">DWIP SARKAR</span>
                </div>
              </div>

              {/* Call Detail line card */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-50 rounded-2xl text-blue-900 border border-blue-105 shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="text-xs text-gray-400 font-extrabold block uppercase tracking-wider">Direct Mobile</span>
                  <a href="tel:7908649537" className="text-lg font-black text-blue-950 font-mono tracking-wide block hover:text-red-650 transition-colors">
                    +91 7908649537
                  </a>
                </div>
              </div>

              {/* WhatsApp Detail link line card */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-600 border border-emerald-105 shrink-0">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <span className="text-xs text-gray-400 font-extrabold block uppercase tracking-wider">WhatsApp Number</span>
                  <a 
                    href="https://wa.me/917908649537"
                    target="_blank"
                    rel="referrer"
                    className="text-lg font-black text-emerald-600 font-mono tracking-wide block hover:underline"
                  >
                    +91 7908649537
                  </a>
                </div>
              </div>

              {/* Location Map Detail Line */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-amber-50 rounded-2xl text-amber-800 border border-amber-105 shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="text-xs text-gray-400 font-extrabold block uppercase tracking-wider">Office Address & Lane:</span>
                  <span className="text-xs text-gray-750 font-bold leading-relaxed block">
                    DWIP DIGITAL POINT, Vill: Kholta, Dist: Cooch Behar, West Bengal, PIN Code: 736121, India
                  </span>
                </div>
              </div>

              {/* Open Hours Detail Line */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-50 rounded-2xl text-blue-900 border border-blue-105 shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <span className="text-xs text-gray-400 font-extrabold block uppercase tracking-wider">Business Timing:</span>
                  <span className="text-xs text-blue-955 font-black block leading-snug">
                    11:00 AM to 08:00 PM (Monday to Saturday)
                  </span>
                </div>
              </div>

            </div>

            {/* Direct Urgent Multi-click Actions */}
            <div className="mt-8 pt-6 border-t-2 border-dashed border-yellow-200 grid grid-cols-2 gap-3.5">
              <a
                href="tel:7908649537"
                className="py-3 px-4 bg-[#000080] hover:bg-blue-900 text-white rounded-2xl text-center text-xs font-black shadow-xs hover:shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <Phone size={14} className="shrink-0" />
                <span>Call Now</span>
              </a>
              <a
                href="https://wa.me/917908649537"
                target="_blank"
                rel="referrer"
                className="py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl text-center text-xs font-black shadow-xs hover:shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <MessageSquare size={14} className="shrink-0" />
                <span>WhatsApp Now</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
