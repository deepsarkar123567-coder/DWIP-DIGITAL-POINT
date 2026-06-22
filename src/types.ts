export interface ServiceItem {
  id: string;
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  descriptionEn: string;
  iconName: string;
  documentsBn: string[];
  documentsEn: string[];
  bannerUrl?: string;
  feeBn?: string;
  feeEn?: string;
  processingTimeBn?: string;
  processingTimeEn?: string;
}

export interface FAQItem {
  questionBn: string;
  questionEn: string;
  answerBn: string;
  answerEn: string;
}

export interface TranslationDict {
  navHome: string;
  navServices: string;
  navChecker: string;
  navCertificates: string;
  navAbout: string;
  navContact: string;
  
  heroTitle: string;
  heroTagline: string;
  heroSubtextBn: string;
  heroSubtextEn: string;
  buttonCall: string;
  buttonWhatsApp: string;
  
  servicesTitle: string;
  servicesSubtitle: string;
  serviceDetailsLabel: string;
  serviceDocsLabel: string;
  serviceFeeLabel: string;
  serviceSpeedLabel: string;
  
  checkerTitle: string;
  checkerSubtitle: string;
  checkerSelectLabel: string;
  checkerDocsRequired: string;
  checkerDisclaimer: string;
  
  certificatesTitle: string;
  certificatesSubtitle: string;
  certificateBcTitle: string;
  certificateBcAgency: string;
  certificatePanTitle: string;
  certificatePanAgency: string;
  certificateAepsTitle: string;
  certificateAepsAgency: string;
  certificateViewButton: string;
  certificateCloseButton: string;
  certificateVerified: string;
  
  aboutTitle: string;
  aboutText: string;
  aboutFeature1Title: string;
  aboutFeature1Desc: string;
  aboutFeature2Title: string;
  aboutFeature2Desc: string;
  aboutFeature3Title: string;
  aboutFeature3Desc: string;
  
  contactTitle: string;
  contactSubtitle: string;
  contactProprietor: string;
  contactMobile: string;
  contactWhatsApp: string;
  contactAddressLabel: string;
  contactAddress: string;
  contactOpenHoursLabel: string;
  contactOpenHours: string;
  contactHeading: string;
  
  formName: string;
  formPhone: string;
  formService: string;
  formMessage: string;
  formSubmit: string;
  formSuccessMessage: string;
  formWhatsAppSubmit: string;
  
  footerTagline: string;
  footerRights: string;
}
