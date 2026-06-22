import { ServiceItem, FAQItem, TranslationDict } from '../types';

export const servicesData: ServiceItem[] = [
  {
    id: "aeps",
    titleBn: "যেকোনো ব্যাংক থেকে টাকা তোলা",
    titleEn: "AEPS Cash Withdrawal",
    descriptionBn: "আধার কার্ড ও হাতের ছাপের (fingerprint) মাধ্যমে যেকোনো ব্যাংকের অ্যাকাউন্ট থেকে সম্পূর্ণ নিরাপদে টাকা উঠানো বা ব্যালেন্স চেক করা যায়।",
    descriptionEn: "Withdraw cash or check balance safely from any bank account using Aadhaar biometric authentication.",
    iconName: "Fingerprint",
    documentsBn: ["আধার কার্ড নম্বর (লিঙ্কড ব্যাংক অ্যাকাউন্ট থাকতে হবে)", "গ্রাহকের আধার বায়োমেট্রিক (হাতের ছাপ) উপস্থিত থাকতে হবে"],
    documentsEn: ["Aadhaar Card Number (linked to bank account)", "Customer's biometric fingerprint (must be present)"],
    feeBn: "₹১০০ - ₹৫০০ টাকা তুলতে চার্জ ₹৫ | ₹৫০০ - ₹১০০০ টাকা তুলতে চার্জ ₹১০",
    feeEn: "₹100 to ₹500: ₹5 charge | ₹500 to ₹1000: ₹10 charge",
    processingTimeBn: "তৎক্ষণাৎ (১-২ মিনিট)",
    processingTimeEn: "Instant (1-2 minutes)"
  },
  {
    id: "pan",
    titleBn: "নতুন প্যান কার্ড আবেদন ও সংশোধন",
    titleEn: "New PAN Card & Correction",
    descriptionBn: "নতুন প্যান কার্ড (PAN Card) তৈরি করা এবং পুরনো প্যান কার্ডের নাম, জন্মতারিখ, ছবি বা স্বাক্ষর সংশোধন করা হয়।",
    descriptionEn: "Apply for a new PAN card or make corrections (name, DOB, photo, signature) to your existing PAN card.",
    iconName: "CreditCard",
    documentsBn: ["আধার কার্ডের কপি (মোবাইল নম্বর লিঙ্কড থাকলে ই-প্যান দ্রুত পাবেন)", "২ কপি পাসপোর্ট সাইজ ছবি (স্বাক্ষর সহ প্যান কার্ডের জন্য)", "আধার কার্ডের সাথে জন্মতারিখ ম্যাচিং ডকুমেন্ট"],
    documentsEn: ["Aadhaar Card copy (Linked mobile number is preferred for fast e-PAN)", "2 Copy passport-size photo (for signed physical PAN Card)", "Valid Date of Birth proof matching Aadhaar"],
    feeBn: "নতুন প্যান কার্ড আবেদন: ₹১৫৭ মাত্র | ডিজিটাল ই-প্যান কার্ড: ₹১০৭ মাত্র",
    feeEn: "New PAN Card Apply: ₹157 only | E-PAN card: ₹107 only",
    processingTimeBn: "ই-প্যান ৩-৫ দিন, ফিজিক্যাল কার্ড ১৫ দিন",
    processingTimeEn: "e-PAN in 3-5 days, physical card in 15 days"
  },
  {
    id: "aadhaar-pvc",
    titleBn: "আধার PVC কার্ড অর্ডার",
    titleEn: "Aadhaar PVC Card Order",
    descriptionBn: "অনলাইনের মাধ্যমে সরকারি হাই-সিকিউরিটি প্লাস্টিক আধার PVC কার্ড অর্ডার করে সরাসরি আপনার বাড়িতে নিয়ে আসুন।",
    descriptionEn: "Order official, water-resistant high-security plastic Aadhaar PVC cards directly from UIDAI to your doorstep.",
    iconName: "Contact",
    documentsBn: ["আধার কার্ড নম্বর অথবা আধার এনরোলমেন্ট স্লিপ", "আধার লিঙ্কড মোবাইল নম্বর (অথবা মোবাইল ওটিপি পেতে সাহায্যকারী সচল নম্বর)"],
    documentsEn: ["Aadhaar Card Number or Enrolment Slip ID", "Active mobile number to register and receive OTP for download"],
    feeBn: "পোস্টাল সার্ভিস ও আধার PVC কার্ড অর্ডার চার্জ: ₹১০০ মাত্র",
    feeEn: "Aadhaar PVC Card Order Charge: ₹100 only",
    processingTimeBn: "পোস্টের মাধ্যমে ১০-১৫ দিনের মধ্যে ডেলিভারি",
    processingTimeEn: "Delivered via Speed Post within 10-15 days"
  },
  {
    id: "recharge",
    titleBn: "মোবাইল ও DTH রিচার্জ",
    titleEn: "Mobile & DTH Recharge",
    descriptionBn: "Jio, Airtel, Vi, BSNL মোবাইল প্ল্যান এবং Tata Play, Dish TV, Airtel DTH, Videocon D2H রিচার্জ তাত্ক্ষণিক অফার ও ক্যাশব্যাক সহ করা হয়।",
    descriptionEn: "Instant recharges for all major network operators (Jio, Airtel, Vi, BSNL) and direct-to-home TV networks (Tata Play, Dish TV, Airtel DTH). Mobile recharges are based on official operator plans.",
    iconName: "Smartphone",
    documentsBn: ["মোবাইল নম্বর অথবা DTH গ্রাহক আইডি", "অফার জানার জন্য কাঙ্ক্ষিত প্ল্যানের বিবরণ"],
    documentsEn: ["Mobile Number or DTH Customer ID / VC Number", "Details of preferred plans/addons"],
    feeBn: "মোবাইল রিচার্জ প্ল্যান ভিত্তিক (অফিসিয়াল অপারেটর রেট অনুযায়ী)",
    feeEn: "Plan-Based rates (Pay as per chosen operator talktime/data plans, no extra charge)",
    processingTimeBn: "তৎক্ষণাৎ (১ মিনিট)",
    processingTimeEn: "Instant (1 minute)"
  },
  {
    id: "electricity-bill",
    titleBn: "কারেন্টের বিল জমা",
    titleEn: "Electricity Bill Payment",
    descriptionBn: "WBSEDCL বা যেকোনো পাওয়ার বোর্ডের বিদ্যুতের বিল খুব সহজে ও নিরাপদে জমা দেওয়া হয় এবং সাথে সাথে পাকা রসিদ দেওয়া হয়।",
    descriptionEn: "Pay your WBSEDCL or other state electricity board bills conveniently and get genuine system-generated invoice prints.",
    iconName: "Zap",
    documentsBn: ["বিদ্যুৎ বিল কপি অথবা কনজিউমার আইডি (Consumer ID)", "বিল লিঙ্কড মোবাইল নম্বর"],
    documentsEn: ["Latest electricity bill copy or Consumer ID", "Mobile number for receipt alert SMS"],
    feeBn: "সরকারি বিলের পরিমাণ + প্রতি ১০০০ টাকার বিলে ২০ টাকা চার্জ",
    feeEn: "Govt Bill amount + Extra charge: ₹20 per ₹1000 bill amount",
    processingTimeBn: "তাত্ক্ষণিক রসিদ ও সাকসেস স্টেটাস আপডেট",
    processingTimeEn: "Instant receipt generation & payment confirmation"
  },
  {
    id: "digital-banking",
    titleBn: "ডিজিটাল ও ব্যাংকিং পরিষেবা",
    titleEn: "Digital & Banking Services",
    descriptionBn: "যেকোনো ব্যাংকে টাকা পাঠানো (Domestic Money Transfer), মিনি স্টেটমেন্ট বের করা, নতুন ব্যাংক অ্যাকাউন্ট খোলা এবং ডিজিটাল ইনস্যুরেন্স পেমেন্ট করা হয়।",
    descriptionEn: "Transfer money instantly to any bank account (Domestic Money Transfer), generate mini statements, open new digital accounts, and secure vehicles via micro-insurance.",
    iconName: "Building2",
    documentsBn: ["টাকা পাঠানোর জন্য প্রাপকের ব্যাংক অ্যাকাউন্ট নম্বর এবং আই এফ এস সি (IFSC) কোড", "টাকা তোলার জন্য আধার কার্ড ও হাতের ছাপ"],
    documentsEn: ["Receiver's Bank Account Number & IFSC code for wire transfers", "Aadhaar Card & fingerprint for biometric agent banking withdrawals"],
    feeBn: "ব্যাংক নির্ধারিত চার্জ অনুযায়ী (Domestic transfer মাত্র ১% চার্জ)",
    feeEn: "As per bank norms (Domestic money transfers starting from tiny flat 1% rate)",
    processingTimeBn: "IMPS তাত্ক্ষণিক ক্রেডিট (১ মিনিট)",
    processingTimeEn: "Instant IMPS Credit to receiver bank (1 minute)"
  }
];

export const faqsData: FAQItem[] = [
  {
    questionBn: "টাকা তোলার ক্ষেত্রে কোন অতিরিক্ত চার্জ নেওয়া হয়?",
    questionEn: "Are there any extra charges for AEPS cash withdrawals?",
    answerBn: "হ্যাঁ, আধার কার্ডের মাধ্যমে টাকা তোলার সুবিধার্থে সার্ভিস চার্জ প্রযোজ্য: ₹১০০ থেকে ₹৫০০ তোলার জন্য মাত্র ₹৫ চার্জ এবং ₹৫০০ থেকে ₹১০০০ তোলার জন্য ₹১০ চার্জ লাগে।",
    answerEn: "Yes, for convenience and handling of biometric cash withdrawals: ₹100 to ₹500 is ₹5 charge, and ₹500 to ₹1000 is ₹10 charge."
  },
  {
    questionBn: "আমার আধার কার্ডের সাথে মোবাইল নম্বর লিঙ্ক নেই, আমি কি প্যান কার্ড তৈরি করতে পারবো?",
    questionEn: "Can I get a PAN card if my Aadhaar is not linked to minor mobile number?",
    answerBn: "হ্যাঁ, নিশ্চয়ই! আধার কার্ডে মোবাইল নম্বর লিঙ্ক না থাকলেও আপনি বায়োমেট্রিক ফিঙ্গারপ্রিন্ট অথবা সাধারণ ফিজিক্যাল ডকুমেন্টস সাবমিশনের মাধ্যমে আমাদের সেন্টার থেকে প্যান কার্ড আবেদন করতে পারবেন। এ ক্ষেত্রে ১৫ দিনের মধ্যে ফিজিক্যাল কার্ড আপনার ঠিকানায় পৌঁছাবে।",
    answerEn: "Yes, definitely! Even if your Aadhaar is not linked to a mobile number, you can get a PAN Card applied via physical paper trails or biometrics here. The physical card gets shipped safely to your home address."
  },
  {
    questionBn: "সরকারি ফার্মগুলির প্রিন্ট আউট ও রসিদের জন্য কেমন কাগজ ব্যবহার করা হয়?",
    questionEn: "What kind of paper quality is used for printing schemes and receipts?",
    answerBn: "আমরা আমাদের গ্রাহকদের সর্বোচ্চ মানের ১০০% লেডি-কালার প্রিন্টিং এবং রসিদের জন্য উন্নত মানের ৮০ GSM ম্যাট বা গ্লসি গোল্ডেন কাগজ ব্যবহার করে থাকি যাতে আপনার রসিদ অনেক দিন পর্যন্ত টেকসই এবং উজ্জ্বল থাকে।",
    answerEn: "We print all receipt and enrollment copies on high-density high-quality 80 GSM white or high-finish index glossy stocks to guarantee long-lasting text and barcode legibility."
  },
  {
    questionBn: "কোনো কারণে টাকা কেটে নিয়ে ব্যালেন্স ক্রেডিট না হলে কি করতে হবে?",
    questionEn: "What happens if money gets deducted from my account but isn't received?",
    answerBn: "AEPS বা টাকা মেটানোর সময় কখনো ব্যাঙ্ক সার্ভারের ত্রুটির কারণে ডেবিট হয়ে টাকা আটকে গেলে চিন্তার কিছু নেই। এটি সরকারি নির্দেশাবলি অনুসারে সাধারণত ৩-৭ কার্যদিবসের মধ্যে সরাসরি আপনার ব্যাঙ্ক অ্যাকাউন্টে অটো-ক্রেডিট হয়ে যায়। আমরা গ্রাহকদের একটি ট্র্যাকিং স্লিপ প্রিন্ট করে দিই যা ব্যাঙ্কে জমা করা যায়।",
    answerEn: "If money gets debited but failed due to bank server issues, worry not. Per banking rules, it is safely auto-credited back to your original source account within 3 to 7 working days. We supply a official transaction failure report for customer convenience."
  }
];

export const banglaTranslations: TranslationDict = {
  navHome: "হোম",
  navServices: "পরিষেবাসমূহ",
  navChecker: "ডকুমেন্ট ও চার্জ চেকার",
  navCertificates: "সার্টিফিকেট ও অনুমোদন",
  navAbout: "আমাদের সম্পর্কে",
  navContact: "যোগাযোগ",
  
  heroTitle: "DWIP DIGITAL POINT",
  heroTagline: "ডিজিটাল ইন্ডিয়া, ডিজিটাল সেবা",
  heroSubtextBn: "আপনার এলাকার একমাত্র বিশ্বস্ত এবং সবচেয়ে দ্রুত ও নিরাপদ ডিজিটাল ও গ্রামীণ ব্যাংকিং সেবা কেন্দ্র।",
  heroSubtextEn: "The most trusted, fastest and highly secure common digital service and agent banking station in your local locality.",
  buttonCall: "কল করুন (Call)",
  buttonWhatsApp: "হোয়াটসঅ্যাপ করুন (WhatsApp)",
  
  servicesTitle: "আমাদের বিশেষ পরিষেবাসমূহ",
  servicesSubtitle: "গ্রামের মানুষের জন্য সুলভ ও নির্ভরযোগ্য ডিজিটাল সেবা",
  serviceDetailsLabel: "পরিষেবার বিবরণ:",
  serviceDocsLabel: "প্রয়োজনীয় নথিপত্র:",
  serviceFeeLabel: "নিরাপত্তা ও গতি:",
  serviceSpeedLabel: "প্রক্রিয়াকরণের সময়:",
  
  checkerTitle: "প্রয়োজনীয় ডকুমেন্ট চেকার",
  checkerSubtitle: "পরিষেবা গ্রহণের আগে প্রয়োজনীয় নথি জেনে নিন যাতে ভুলত্রুটি ছাড়া দ্রুত কাজ হয়",
  checkerSelectLabel: "একটি পরিষেবা নির্বাচন করুন:",
  checkerDocsRequired: "কাগজপত্র ও শর্তাবলি:",
  checkerDisclaimer: "* দয়া করে অরিজিনাল নথি সাথে আনুন। ফটো কপি এবং মোবাইল স্লিপ ও গ্রহণযোগ্য হতে পারে।",
  
  certificatesTitle: "সার্টিফিকেট ও অনুমোদন",
  certificatesSubtitle: "আমরা ভারত সরকার এবং বিভিন্ন শীর্ষ স্থানীয় ব্যাংক অনুমোদিত একটি নিবন্ধিত ডিজিটাল সার্ভিস পয়েন্ট",
  certificateBcTitle: "বিসি ব্যাংক এজেন্ট সার্টিফিকেট (CSP)",
  certificateBcAgency: "National Payments Corporation of India & Partner Banks",
  certificatePanTitle: "UTIITSL প্যান ডিলার লাইসেন্স",
  certificatePanAgency: "UTI Infrastructure Technology and Services Limited",
  certificateAepsTitle: "AEPS আধার ব্যাংকিং কিয়স্ক পারমিট",
  certificateAepsAgency: "NSDL Payment Bank & FINO Services",
  certificateViewButton: "সার্টিফিকেট দেখুন",
  certificateCloseButton: "বন্ধ করুন",
  certificateVerified: "মূল কপি অনুমোদিত এবং নিবন্ধিত",
  
  aboutTitle: "আমাদের সম্পর্কে",
  aboutText: "DWIP DIGITAL POINT একটি বিশ্বস্ত ডিজিটাল সেবা কেন্দ্র। এখানে AEPS-এর মাধ্যমে যেকোনো ব্যাংক থেকে টাকা তোলা, নতুন PAN Card আবেদন ও সংশোধন, Aadhaar PVC Card Order, মোবাইল ও DTH রিচার্জ, বিদ্যুৎ বিল জমা এবং বিভিন্ন অনলাইন পরিষেবা প্রদান করা হয়। দ্রুত, নিরাপদ ও গ্রাহকবান্ধব পরিষেবা আমাদের লক্ষ্য। আমরা স্থানীয় গ্রামের প্রতিটি ঘরে ঘরে ডিজিটাল পরিষেবাকে পৌঁছে দিতে বদ্ধপরিকর।",
  aboutFeature1Title: "নিরাপদ ও নির্ভরযোগ্য",
  aboutFeature1Desc: "যেকোনো ব্যাংক থেকে আধার বায়োমেট্রিকের মাধ্যমে সুরক্ষিতভাবে টাকা তুলুন। কোনো দুর্নীতির সুযোগ নেই।",
  aboutFeature2Title: "দ্রুত ও তাত্ক্ষণিক রসিদ",
  aboutFeature2Desc: "প্রতিটি কাজের সাথে সাথে পাকা প্রিন্টেড রসিদ বা ডিজিটাল কনফিগারেশন স্লিপ দেওয়া হয়।",
  aboutFeature3Title: "সহযোগিতাপূর্ণ মনোভাব",
  aboutFeature3Desc: "ফর্ম ফিল আপ বা স্কলারশিপের ক্ষেত্রে নির্ভুল ও সুনির্দিষ্ট গাইডেন্স দেওয়া হয় অভিজ্ঞ টিম দ্বারা।",
  
  contactTitle: "যোগাযোগ ও ঠিকানা",
  contactSubtitle: "যেকোনো সাহায্য, কাজের অর্ডার বা জিজ্ঞাসার জন্য সরাসরি যোগাযোগ করুন",
  contactProprietor: "প্রোপাইটর: দ্বীপ সরকার (DWIP SARKAR)",
  contactMobile: "৭৯০৮৬৪৯৫৩৭",
  contactWhatsApp: "৭৯০৮৬৪৯৫৩৭",
  contactAddressLabel: "ঠিকানা / অবস্থান:",
  contactAddress: "DWIP DIGITAL POINT, সুকান্ত পল্লী, (ডিজিটাল সেবা সেন্টারের জন্য বিশেষ সাইনবোর্ড), ক্যানিং ও বারুইপুর এলাকা সংলগ্ন গ্রাম অঞ্চল, পশ্চিমবঙ্গ",
  contactOpenHoursLabel: "খোলা থাকার সময়:",
  contactOpenHours: "সোমবার থেকে শনিবার, সকাল ১১:০০ টা থেকে রাত ০৮:০০ টা পর্যন্ত (রবিবার বন্ধ)",
  contactHeading: "যোগাযোগ করুন",
  
  formName: "আপনার নাম",
  formPhone: "মোবাইল নম্বর",
  formService: "পছন্দের পরিষেবা",
  formMessage: "আপনার জিজ্ঞাসা বা বিষয়",
  formSubmit: "জিজ্ঞাসা পাঠান (সেন্টারে)",
  formSuccessMessage: "আপনার জিজ্ঞাসা সফলভাবে জমা হয়েছে! আমরা শীঘ্রই আপনার সাথে যোগাযোগ করবো।",
  formWhatsAppSubmit: "সরাসরি হোয়াটস্অ্যাপ-এ মেসেজ করুন",
  
  footerTagline: "ডিজিটাল সেবা কেন্দ্র",
  footerRights: "সর্বস্বত্ব সংরক্ষিত। ক্যানিং ও বারুইপুর গ্রামীণ ডিজিটাল উদ্যোগ।"
};

export const englishTranslations: TranslationDict = {
  navHome: "Home",
  navServices: "Services",
  navChecker: "Docs & Charges",
  navCertificates: "Certificates",
  navAbout: "About Us",
  navContact: "Contact Us",
  
  heroTitle: "DWIP DIGITAL POINT",
  heroTagline: "Digital India, Digital Seva",
  heroSubtextBn: "Your area's single most secure, efficient, and reliable local outlet for banking and digital procedures.",
  heroSubtextEn: "Your area's most trusted, fastest and highly secure common digital service and agent banking station in your local locality.",
  buttonCall: "Call Now",
  buttonWhatsApp: "WhatsApp Now",
  
  servicesTitle: "Our Featured Services",
  servicesSubtitle: "Affordable, secure & friendly assistance for local people",
  serviceDetailsLabel: "Service Overview:",
  serviceDocsLabel: "Required Documents:",
  serviceFeeLabel: "Validation & Speed:",
  serviceSpeedLabel: "Processing Speed:",
  
  checkerTitle: "Documents Required Checker",
  checkerSubtitle: "Avoid multiple trips to the center! Select any service below to know exactly what documents you need to carry for faster processing.",
  checkerSelectLabel: "Choose any service:",
  checkerDocsRequired: "Required Documents / Criteria:",
  checkerDisclaimer: "* Please bring original documents if possible. Good quality photos or scans on WhatsApp are also acceptable for faster processing.",
  
  certificatesTitle: "License & Official Approvals",
  certificatesSubtitle: "We are fully authorized and certified by government bodies and respective corporate partners to handle financial transactions.",
  certificateBcTitle: "Business Correspondent Bank Agent (CSP)",
  certificateBcAgency: "National Payments Corporation of India & Partner Banks",
  certificatePanTitle: "UTIITSL Authorized PAN Franchise",
  certificatePanAgency: "UTI Infrastructure Technology and Services Limited",
  certificateAepsTitle: "AEPS Aadhaar Banking Kiosk Permit",
  certificateAepsAgency: "NSDL Payment Bank & FINO Services",
  certificateViewButton: "Verify License & View",
  certificateCloseButton: "Close Preview",
  certificateVerified: "Original Copy Licensed & Active State",
  
  aboutTitle: "About DWIP Digital Point",
  aboutText: "DWIP DIGITAL POINT is a trusted digital service help point run by DWIP SARKAR. We offer standard financial withdrawals with Aadhaar systems (AEPS), speedy new PAN card allocations, official UIDAI Aadhaar PVC plastic card delivery assistance, quick recharge tokens for mobiles/dish services, online grid electrical payments, exam form creations, and state welfare program compliance checks.",
  aboutFeature1Title: "100% Safe Biometric Banking",
  aboutFeature1Desc: "Protected cash transactions using secure UIDAI fingerprints. No third-party data tracking or hidden deductions.",
  aboutFeature2Title: "Genuine Computerized Receipts",
  aboutFeature2Desc: "Every transaction generates instant valid server-printed receipts, matching state system reports perfectly.",
  aboutFeature3Title: "Friendly Village Assistance",
  aboutFeature3Desc: "Our polite representatives double-check applications on screen with customers before payment submittal.",
  
  contactTitle: "Get in Touch & Visit Us",
  contactSubtitle: "Connect directly for express jobs, instant balance bookings, or standard assistance",
  contactProprietor: "Proprietor: DWIP SARKAR",
  contactMobile: "7908649537",
  contactWhatsApp: "7908649537",
  contactAddressLabel: "Office Address / Lane:",
  contactAddress: "DWIP DIGITAL POINT, Vill: Kholta, Dist: Cooch Behar, West Bengal, PIN: 736121",
  contactOpenHoursLabel: "Business Timing:",
  contactOpenHours: "11:00 AM to 08:00 PM (Monday to Saturday)",
  contactHeading: "Contact Station",
  
  formName: "Full Name",
  formPhone: "Mobile Number",
  formService: "Preferred Service",
  formMessage: "Tell us about your query",
  formSubmit: "Submit Offline Query",
  formSuccessMessage: "Your query has been logged! Our executive DWIP SARKAR will check it instantly or call you back.",
  formWhatsAppSubmit: "Direct WhatsApp Message",
  
  footerTagline: "Common Digital Service Center",
  footerRights: "All Rights Reserved. Authorized Digital Initiative."
};
