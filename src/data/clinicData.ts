export interface Speciality {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  iconName: string;
  leadDoctorId: string;
  commonConditions: string[];
  keyTreatments: {
    title: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  speciality: string;
  specialitySlug: string;
  qualifications: string;
  experienceYears: number;
  experienceBio: string;
  bio: string;
  image: string;
  languages: string[];
  availability: string;
  rating: number;
  reviewCount: number;
  awards: string[];
}

export interface ServicePackage {
  id: string;
  title: string;
  tag: string;
  subtitle: string;
  description: string;
  price: string;
  duration: string;
  isPopular?: boolean;
  features: string[];
  recommendedFor: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  age?: number;
  treatment: string;
  speciality: string;
  date: string;
  rating: number;
  quote: string;
  doctorName: string;
}

export const CLINIC_INFO = {
  name: "Aurevia Health & Wellness",
  legalNotice: "Illustrative Showcase Project for Smritora Digital Agency. All entities and personas are fictional.",
  tagline: "Where Clinical Excellence Meets Human-Centered Care",
  shortAddress: "142 Kensington High St, Kensington, London W8 7RL",
  fullAddress: "The Medical Pavilion, Suite 400, 142 Kensington High Street, Kensington, London W8 7RL, United Kingdom",
  phone: "+44 (0) 20 7946 0912",
  phoneHref: "tel:+442079460912",
  emergencyPhone: "+44 (0) 20 7946 0999",
  whatsappNumber: "+44 7700 900123",
  whatsappLink: "https://wa.me/447700900123?text=Hello%20Aurevia%20Clinic,%20I%20would%20like%20to%20inquire%20about%20a%20consultation",
  email: "concierge@aureviahealth.demo",
  openingHours: {
    weekdays: "07:30 – 20:00",
    saturday: "08:30 – 18:00",
    sunday: "09:00 – 16:00",
  },
  stats: [
    { label: "Patient Consultations", value: "15,000+", detail: "Delivered with personalized aftercare" },
    { label: "Patient Satisfaction", value: "99.4%", detail: "Independently audited patient reviews" },
    { label: "Medical Specialists", value: "18+", detail: "Leading UK & International Consultants" },
    { label: "Average Wait Time", value: "< 5 mins", detail: "Direct-to-suite concierge check-in" },
  ],
  googleMapsDemoLink: "https://maps.google.com/?q=Kensington+High+Street+London",
};

export const SPECIALITIES: Speciality[] = [
  {
    id: "gen-med",
    slug: "general-medicine",
    name: "General Medicine",
    tagline: "Holistic, comprehensive primary care and rapid diagnostic evaluations.",
    shortDesc: "Dedicated private GP consultations, chronic condition management, and rapid laboratory diagnostics delivered without rush.",
    fullDesc: "Our General Medicine division redefines primary care. We offer unrushed 45-minute consultations with senior physicians who look at your complete health narrative. From preventive wellness checks and travel medicine to acute illness treatment and continuous management of complex multi-system conditions, we serve as your trusted medical partner.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1200&q=80",
    iconName: "Stethoscope",
    leadDoctorId: "dr-arthur-vance",
    commonConditions: [
      "Hypertension and cardiovascular risk assessment",
      "Type 2 diabetes & metabolic syndrome",
      "Persistent fatigue and endocrine imbalances",
      "Respiratory infections and asthma",
      "Digestive complaints and IBS management",
      "Executive health maintenance"
    ],
    keyTreatments: [
      {
        title: "Extended General Practitioner Consultations",
        description: "Thorough 45-minute appointments that allow in-depth history taking, clinical examinations, and personalized treatment plans."
      },
      {
        title: "Rapid In-House Diagnostic Blood Panels",
        description: "Full biochemistry, haematology, lipid profiles, and hormonal panels with same-day confidential results."
      },
      {
        title: "Chronic Disease Optimization",
        description: "Evidence-based protocols to stabilize and reverse chronic health markers with ongoing remote tracking."
      },
      {
        title: "Same-Day Specialist Referrals",
        description: "Immediate direct coordination with on-site and hospital-affiliated clinical specialists."
      }
    ],
    faqs: [
      {
        question: "How long are general medicine consultations at Aurevia?",
        answer: "Standard initial consultations are 45 minutes to ensure no symptom is overlooked. Follow-up reviews are typically 30 minutes."
      },
      {
        question: "Can I receive repeat prescriptions and sick certificates?",
        answer: "Yes, our registered physicians can provide private digital prescriptions dispatched to your local pharmacy or directly to your home, along with official medical certificates."
      },
      {
        question: "Are blood tests completed during the appointment?",
        answer: "Yes, our on-site phlebotomy suite allows blood sampling during your visit, with many routine panels reporting back in under 4 hours."
      }
    ]
  },
  {
    id: "derm",
    slug: "dermatology",
    name: "Dermatology & Skin Health",
    tagline: "Medical precision and aesthetic harmony for skin, hair, and nails.",
    shortDesc: "Advanced digital dermoscopy, full-body mole mapping, inflammatory skin condition therapies, and bespoke dermatological care.",
    fullDesc: "Aurevia Dermatology combines clinical pathology with subtle, restorative aesthetic medicine. Our dermatologists utilize ultra-high-definition digital dermoscopy for early melanoma detection and formulate personalized treatments for acne, rosacea, eczema, and psoriasis, restoring cutaneous vitality and confidence.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80",
    iconName: "Sparkles",
    leadDoctorId: "dr-elena-rostova",
    commonConditions: [
      "Atypical moles and skin lesion assessments",
      "Severe acne vulgaris and cystic scarring",
      "Rosacea, redness, and vascular fragility",
      "Chronic eczema, dermatitis, and psoriasis",
      "Hair thinning, alopecia, and scalp disorders",
      "Hyperpigmentation and melasma"
    ],
    keyTreatments: [
      {
        title: "Whole-Body Automated Mole Mapping",
        description: "AI-assisted high-resolution dermoscopic imaging tracking microscopic skin changes over time for early skin cancer intervention."
      },
      {
        title: "Targeted Medical Phototherapy & Laser",
        description: "Medical-grade vascular and pigment lasers tailored to sensitive skin types for vascular lesions and erythema."
      },
      {
        title: "Minor Cutaneous Surgery & Biopsy",
        description: "Painless excision of cysts, skin tags, atypical naevi, and basal cell carcinomas with refined plastic closure techniques."
      },
      {
        title: "Custom Cutaneous Compounding",
        description: "Prescription topical formulations tailored precisely to your skin barrier biology and sensitivities."
      }
    ],
    faqs: [
      {
        question: "What is digital mole mapping?",
        answer: "It is an automated photographic scan of your entire skin surface that logs each mole with microscopic resolution. If a mole changes size, color, or symmetry in future checkups, the system flags it immediately."
      },
      {
        question: "Do you treat both medical skin conditions and cosmetic concerns?",
        answer: "Yes, our consultants are board-certified medical dermatologists with fellowship training in cutaneous oncology as well as restorative aesthetic therapies."
      }
    ]
  },
  {
    id: "dental",
    slug: "dental-care",
    name: "Dental Care & Aesthetics",
    tagline: "Bespoke restorative dentistry, microscopic oral surgery, and smile harmony.",
    shortDesc: "Gentle preventative hygiene, digital smile design, and restorative ceramic dentistry in an anxiety-free environment.",
    fullDesc: "Step into a dental sanctuary designed to dissolve anxiety. Aurevia Dental integrates 3D intraoral scanners, whisper-quiet electric handpieces, and biocompatible ceramic restorations. Whether you require meticulous preventative hygiene or a comprehensive functional smile restoration, we prioritize comfort and longevity.",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
    iconName: "Smile",
    leadDoctorId: "dr-julian-sterling",
    commonConditions: [
      "Enamel erosion, tooth decay, and cavities",
      "Gingivitis, periodontitis, and gum recession",
      "Dental misalignment and malocclusion",
      "Tooth wear, bruxism, and temporomandibular joint (TMJ) discomfort",
      "Discolored, chipped, or missing teeth",
      "Dental anxiety and phobia"
    ],
    keyTreatments: [
      {
        title: "Guided Biofilm Therapy (AirFlow Prophylaxis)",
        description: "Pain-free warm water and fine erythritol powder hygiene cleaning that preserves delicate enamel and removes tenacious stain."
      },
      {
        title: "3D Digital Smile Architecture",
        description: "Full digital smile simulation before any procedure begins, ensuring natural aesthetics harmonious with facial proportions."
      },
      {
        title: "Minimally Invasive Ceramic Veneers & Crowns",
        description: "High-translucency feldspathic ceramics bonded with microscopic precision to reinforce tooth structure."
      },
      {
        title: "Comprehensive Invisible Orthodontics",
        description: "Custom clear aligner treatments with remote monitoring to align teeth seamlessly without conspicuous brackets."
      }
    ],
    faqs: [
      {
        question: "How do you help patients who experience dental anxiety?",
        answer: "Our suites feature noise-cancelling headphones, acoustic shielding, warm herbal compresses, and optional twilight sedation overseen by our consultant anaesthetist."
      },
      {
        question: "Are your dental restorations metal-free?",
        answer: "Yes, 100% of our restorative materials are biocompatible, metal-free ceramics and advanced hybrid resins."
      }
    ]
  },
  {
    id: "paed",
    slug: "paediatrics",
    name: "Paediatrics & Child Health",
    tagline: "Compassionate, gentle healthcare for infants, children, and adolescents.",
    shortDesc: "Compassionate, gentle healthcare and developmental milestone tracking for infants, children, and adolescents.",
    fullDesc: "We understand that caring for a child requires clinical mastery paired with immense empathy. Our paediatric suite is a light-filled, reassuring space where children feel safe. We partner with parents from the newborn days through adolescent transitions, offering rapid same-day sickness appointments and comprehensive developmental assessments.",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
    iconName: "HeartPulse",
    leadDoctorId: "dr-maya-lin",
    commonConditions: [
      "Newborn feeding difficulties and colic",
      "Childhood allergies, eczema, and asthma",
      "Growth, motor, and cognitive developmental delays",
      "Recurrent ear, throat, and chest infections",
      "Digestive food intolerances & reflux",
      "Adolescent emotional and hormonal wellness"
    ],
    keyTreatments: [
      {
        title: "Comprehensive Well-Child Milestones",
        description: "Routine periodic assessments monitoring physical growth, neurodevelopmental markers, hearing, and vision."
      },
      {
        title: "Paediatric Allergy & Immunology Testing",
        description: "Gentle skin prick and specific IgE blood panels combined with customized food introduction plans."
      },
      {
        title: "Rapid Childhood Infection Screenings",
        description: "Point-of-care rapid testing for Strep A, RSV, influenza, and ear pressure tympanometry within minutes."
      },
      {
        title: "Bespoke Immunization Schedules",
        description: "Complete UK and international childhood vaccination schedules administered with compassionate distraction techniques."
      }
    ],
    faqs: [
      {
        question: "Can I bring my child in on the same day for an acute illness?",
        answer: "Yes, we reserve dedicated urgent pediatric slots each morning and afternoon for acute fevers, respiratory concerns, or sudden rashes."
      },
      {
        question: "At what age range do you treat patients in paediatrics?",
        answer: "Our paediatricians care for newborn infants through to adolescents up to 18 years of age."
      }
    ]
  },
  {
    id: "women",
    slug: "womens-health",
    name: "Women's Health & Gynaecology",
    tagline: "Empathetic, specialized care across all stages of a woman's life journey.",
    shortDesc: "Empathetic, specialized care across all life stages, from annual reviews to bespoke hormone management.",
    fullDesc: "A dedicated sanctuary focused on women's physiological and hormonal vitality. Our consultant gynaecologists and women's health physicians provide a discreet, unhurried space to discuss reproductive health, contraception, fertility, perimenopause, and pelvic floor restoration.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
    iconName: "ShieldPlus",
    leadDoctorId: "dr-sophia-chen",
    commonConditions: [
      "Perimenopause, menopause, and hormonal fluctuations",
      "Polycystic Ovary Syndrome (PCOS) and metabolic regulation",
      "Endometriosis, pelvic pain, and heavy periods",
      "Pre-conception planning and fertility health assessments",
      "Cervical health screening & HPV vaccination",
      "Post-natal recovery and pelvic floor rehabilitation"
    ],
    keyTreatments: [
      {
        title: "Bioidentical Hormone Replacement Therapy (BHRT)",
        description: "Precision-tailored transdermal and micronized hormone optimization backed by ongoing serum and metabolic profiling."
      },
      {
        title: "Advanced 3D/4D Pelvic Ultrasonography",
        description: "High-resolution transvaginal and pelvic ultrasound scans performed directly by specialist gynaecologists during the appointment."
      },
      {
        title: "Comprehensive Well-Woman Screening",
        description: "Annual multi-system health review including cervical cytology, breast clinical exams, lipid/bone density risk scoring, and thyroid profiling."
      },
      {
        title: "Nutritional & Metabolic Fertility Support",
        description: "Collaborative care plans addressing ovulation disorders, insulin sensitivity, and ovarian reserve testing (AMH)."
      }
    ],
    faqs: [
      {
        question: "Do I need a GP referral to see a women's health specialist?",
        answer: "No referral is required. You can book directly with any of our consultant gynaecologists and female health practitioners."
      },
      {
        question: "How do you personalize menopause management?",
        answer: "We perform comprehensive blood panels (oestradiol, progesterone, testosterone, SHBG, thyroid, lipids) and align therapies with your personal history, bone density, and cardiovascular profile."
      }
    ]
  },
  {
    id: "prev",
    slug: "preventive-health",
    name: "Preventive Health & Longevity",
    tagline: "Proactive, data-driven medicine designed to extend your healthspan.",
    shortDesc: "Proactive biomarker profiling, cardiovascular risk scoring, and evidence-based longevity roadmaps.",
    fullDesc: "Rather than waiting for disease to manifest, Aurevia Preventive Health utilizes cutting-edge medical diagnostics to identify subclinical vulnerabilities years before they present symptoms. Combining multi-omic blood markers, vascular imaging, and VO2-guided cardiopulmonary testing, we craft actionable longevity protocols.",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&q=80",
    iconName: "Activity",
    leadDoctorId: "dr-marcus-hayes",
    commonConditions: [
      "Early cardiovascular plaque and endothelial dysfunction",
      "Insulin resistance, pre-diabetes, and visceral adiposity",
      "Subclinical systemic inflammation (hs-CRP, IL-6)",
      "Nutrient deficiencies, heavy metal and environmental burdens",
      "Cognitive decline risk and ApoE genotyping",
      "Cellular senescence and biological age divergence"
    ],
    keyTreatments: [
      {
        title: "Comprehensive Longevity Biomarker Assay",
        description: "Over 85 specific biomarkers including advanced lipid subfractions (ApoB, Lp(a)), insulin resistance indices, and organ function markers."
      },
      {
        title: "Cardiovascular & Carotid Ultrasound Imaging",
        description: "Direct visualization of arterial intima-media thickness (CIMT) and early arterial calcification assessment."
      },
      {
        title: "Metabolic Flexibility & Resting Metabolic Rate (RMR)",
        description: "Indirect calorimetry and continuous glucose monitoring (CGM) integration to optimize nutritional biochemistry."
      },
      {
        title: "Actionable 12-Month Longevity Protocol",
        description: "A tailored blueprint containing targeted nutraceuticals, exercise prescriptions, sleep optimization, and quarterly check-ins."
      }
    ],
    faqs: [
      {
        question: "Who is the Preventive Health assessment designed for?",
        answer: "It is ideal for individuals aged 25 to 75 who desire proactive insight into their cardiovascular, metabolic, and cellular health to prevent future disease."
      },
      {
        question: "How often should a preventive health screen be repeated?",
        answer: "We recommend an annual comprehensive evaluation, with quarterly focused check-ins to monitor biomarker trends."
      }
    ]
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: "dr-arthur-vance",
    name: "Dr. Arthur Vance",
    title: "Chief Medical Officer & Senior Physician",
    speciality: "General Medicine & Internal Health",
    specialitySlug: "general-medicine",
    qualifications: "MA (Oxon), MB BChir, FRCP (London)",
    experienceYears: 22,
    experienceBio: "22+ years of senior clinical leadership in internal medicine and private ambulatory care across leading London teaching hospitals.",
    bio: "Dr. Vance is a respected consultant in General and Internal Medicine. Prior to co-founding Aurevia, he spent over two decades directing acute diagnostic units and bespoke executive healthcare. His clinical practice champions empathetic listening, thorough diagnostic workups, and collaborative health management.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80",
    languages: ["English", "French"],
    availability: "Monday to Thursday, 08:30 – 17:00",
    rating: 4.98,
    reviewCount: 312,
    awards: ["Fellow of the Royal College of Physicians", "Excellence in Clinical Communication 2023"]
  },
  {
    id: "dr-elena-rostova",
    name: "Dr. Elena Rostova",
    title: "Lead Consultant Dermatologist",
    speciality: "Dermatology & Skin Oncology",
    specialitySlug: "dermatology",
    qualifications: "MD, PhD, MRCP (Dermatology), FAAD",
    experienceYears: 16,
    experienceBio: "16 years specializing in complex inflammatory dermatoses, computerized mole mapping, and restorative cutaneous medicine.",
    bio: "Dr. Rostova is an internationally acclaimed dermatologist with dual expertise in cutaneous oncology and medical aesthetics. She leads Aurevia's Skin Imaging Suite, applying cutting-edge dermoscopy to safeguard skin health while formulating gentle, non-irritating treatment regimens for chronic conditions.",
    image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=800&q=80",
    languages: ["English", "German", "Russian"],
    availability: "Tuesday, Wednesday & Friday, 09:00 – 18:00",
    rating: 4.96,
    reviewCount: 248,
    awards: ["British Association of Dermatologists Fellow", "European Academy of Dermatology Merit"]
  },
  {
    id: "dr-sophia-chen",
    name: "Dr. Sophia Chen",
    title: "Director of Women's Health & Gynaecology",
    speciality: "Women's Health & Gynaecology",
    specialitySlug: "womens-health",
    qualifications: "MBBS, MRCOG, DFSRH, MSc Reproductive Med",
    experienceYears: 18,
    experienceBio: "18 years delivering empathetic, comprehensive gynaecological care, minimally invasive diagnostics, and hormonal optimization.",
    bio: "Dr. Chen is passionate about breaking stigmas around female reproductive and hormonal transitions. She combines advanced ultrasound diagnostics with precision bioidentical hormone therapy, ensuring women receive clear, evidence-based answers at every phase of life.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
    languages: ["English", "Mandarin"],
    availability: "Monday, Wednesday & Thursday, 08:30 – 16:30",
    rating: 4.99,
    reviewCount: 384,
    awards: ["Royal College of Obstetricians & Gynaecologists Gold Medal", "Women in Medicine Advocate 2024"]
  },
  {
    id: "dr-marcus-hayes",
    name: "Dr. Marcus Hayes",
    title: "Head of Preventive Health & Longevity",
    speciality: "Preventive Health & Longevity",
    specialitySlug: "preventive-health",
    qualifications: "MBChB, MD (Cardiology), FACC",
    experienceYears: 19,
    experienceBio: "19 years pioneer in preventive cardiology, metabolic biomarker diagnostics, and cellular longevity protocols.",
    bio: "A preventive cardiologist by background, Dr. Hayes bridges clinical cardiology and proactive longevity science. His practice focuses on early detection of endothelial disease, lipid optimization, and structured lifestyle medicine to compress morbidity and elevate vitality.",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=800&q=80",
    languages: ["English"],
    availability: "Monday to Friday, 08:00 – 16:00",
    rating: 4.97,
    reviewCount: 219,
    awards: ["European Society of Cardiology Fellow", "Longevity Medicine Pioneer Award"]
  },
  {
    id: "dr-julian-sterling",
    name: "Dr. Julian Sterling",
    title: "Clinical Director of Aesthetic & Restorative Dentistry",
    speciality: "Dental Care & Aesthetics",
    specialitySlug: "dental-care",
    qualifications: "BDS (Hons), MJDF RCS (Eng), MClinDent Prosthodontics",
    experienceYears: 15,
    experienceBio: "15 years pioneering microscope-assisted restorative dentistry, biomimetic ceramics, and patient-centered anxiety management.",
    bio: "Dr. Sterling transforms dental care from a clinical chore into a relaxing, luxurious restorative experience. Known for his microscopic handcraftsmanship, he creates natural, long-lasting smiles while ensuring complete patient comfort through gentle touch and tranquil environments.",
    image: "https://images.unsplash.com/photo-1622902046580-2b47f47f5471?auto=format&fit=crop&w=800&q=80",
    languages: ["English", "Italian"],
    availability: "Tuesday to Saturday, 09:00 – 17:30",
    rating: 4.95,
    reviewCount: 195,
    awards: ["British Academy of Cosmetic Dentistry Member", "Best Restorative Case Presentation 2022"]
  },
  {
    id: "dr-maya-lin",
    name: "Dr. Maya Lin",
    title: "Lead Consultant Paediatrician",
    speciality: "Paediatrics & Child Health",
    specialitySlug: "paediatrics",
    qualifications: "MBBS, MRCPCH, DCH",
    experienceYears: 14,
    experienceBio: "14 years dedicated to compassionate infant care, developmental assessments, and paediatric allergy diagnosis.",
    bio: "Dr. Lin is cherished by parents and young patients alike for her calm, playful demeanor and razor-sharp clinical judgment. She specializes in infant feeding issues, early childhood development, and chronic allergic conditions, providing families with clarity and unflagging support.",
    image: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&w=800&q=80",
    languages: ["English", "Cantonese"],
    availability: "Monday, Tuesday, Friday & Saturday, 08:30 – 15:30",
    rating: 4.98,
    reviewCount: 340,
    awards: ["Royal College of Paediatrics & Child Health Fellow", "Family Choice Pediatrician 2023"]
  }
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "pkg-executive",
    title: "Executive Comprehensive Health Screen",
    tag: "Most Popular",
    subtitle: "A 360-degree diagnostic evaluation designed for busy professionals.",
    description: "Our gold-standard diagnostic protocol combining complete biochemical pathology, resting and stress cardiovascular assessments, carotid ultrasound, and a 60-minute physician consultation.",
    price: "£1,450",
    duration: "3.5 Hours",
    isPopular: true,
    features: [
      "Full 85-parameter biochemistry & lipid pathology",
      "Resting 12-lead ECG & cardiovascular risk scoring",
      "Carotid artery ultrasound scan for early plaque",
      "Abdominal and pelvic ultrasonography",
      "60-minute in-depth consultation with Senior Physician",
      "Comprehensive 30-page bound personal medical dossier",
      "Direct phone access to your physician for 30 days"
    ],
    recommendedFor: "Individuals aged 35+ seeking total diagnostic reassurance and proactive health baselines."
  },
  {
    id: "pkg-well-woman",
    title: "Comprehensive Well-Woman Screen",
    tag: "Specialized",
    subtitle: "In-depth female health assessment across hormones, gynaecology, and vitality.",
    description: "Conducted entirely by our consultant gynaecologists, combining 3D pelvic ultrasound, cervical smear and high-risk HPV screening, comprehensive female hormonal profiles, and breast clinical examination.",
    price: "£1,150",
    duration: "2 Hours",
    isPopular: false,
    features: [
      "Pelvic 3D ultrasound examination (uterus & ovaries)",
      "Liquid-based cervical cytology & high-risk HPV typing",
      "Hormone panel: Oestradiol, Progesterone, Testosterone, FSH/LH, Thyroid",
      "Ovarian reserve assessment (AMH) if desired",
      "Clinical breast examination and mammography referral",
      "Dedicated 45-minute consultation with Consultant Gynaecologist",
      "Personalized hormonal and lifestyle optimization blueprint"
    ],
    recommendedFor: "Women at any reproductive stage, perimenopause, or seeking thorough annual peace of mind."
  },
  {
    id: "pkg-longevity",
    title: "Aurevia Longevity & Metabolic Roadmap",
    tag: "Cutting-Edge",
    subtitle: "Precision science targeting cellular healthspan, epigenetics, and cardiovascular defense.",
    description: "An advanced longevity program integrating deep ApoB/Lp(a) cardiometabolic panels, biological aging markers, continuous glucose monitoring analysis, and a structured 12-month wellness plan.",
    price: "£2,250",
    duration: "Full Day + 12-Month Tracking",
    isPopular: false,
    features: [
      "Cardiovascular advanced imaging & arterial stiffness index",
      "Epigenetic biological age estimation (DNA methylation)",
      "Comprehensive metabolic profiling with 14-day CGM sensor",
      "VO2 Max cardiopulmonary exercise assessment",
      "Nutrient, heavy metal, and systemic inflammation screen",
      "Quarterly follow-up biomarker evaluations (4 reviews included)",
      "Bespoke longevity prescription & nutritional medicine strategy"
    ],
    recommendedFor: "Individuals committed to slowing biological aging and optimizing cognitive and physical resilience."
  },
  {
    id: "pkg-dermatology",
    title: "Full-Body Digital Mole Mapping Suite",
    tag: "Preventative",
    subtitle: "State-of-the-art early melanoma surveillance and total skin surface documentation.",
    description: "High-magnification automated digital photography scanning every naevus on your body, analyzed by Consultant Dermatologists to detect pre-malignant changes long before they become visible to the eye.",
    price: "£650",
    duration: "75 Minutes",
    isPopular: false,
    features: [
      "Total body photographic mapping (high-definition polarized)",
      "Microscopic dermoscopy of all atypical and elevated moles",
      "AI-supported comparative change analysis against future visits",
      "Direct examination by Consultant Dermatologist",
      "Immediate biopsy/excision referral if an anomaly is identified",
      "Digital cloud access to your photographic skin atlas",
      "Tailored sun protection and cutaneous barrier guidance"
    ],
    recommendedFor: "Anyone with multiple moles, family history of melanoma, fair complexion, or heavy sun exposure."
  },
  {
    id: "pkg-dental-studio",
    title: "Signature Dental Wellness & Smile Studio",
    tag: "Restorative",
    subtitle: "Gentle pain-free hygiene prophylaxis combined with digital smile diagnostics.",
    description: "Experience dental care elevated to a spa-like retreat: Guided Biofilm Therapy, 3D intraoral diagnostic scanning, enamel remineralization, and cosmetic aesthetic assessment.",
    price: "£420",
    duration: "90 Minutes",
    isPopular: false,
    features: [
      "Full digital 3D intraoral camera and bite analysis",
      "Guided Biofilm Therapy (warm air-flow water polish)",
      "Periodontal pocket charting and gum health indexing",
      "Digital low-radiation diagnostic panoramic radiographs",
      "Enamel strengthening remineralization therapy",
      "Cosmetic smile assessment and mock-up visualization",
      "Luxury oral hygiene home care curation"
    ],
    recommendedFor: "Patients desiring exemplary oral hygiene, fresh breath, and anxiety-free preventative care."
  },
  {
    id: "pkg-family",
    title: "Annual Family Health Membership",
    tag: "Bespoke Care",
    subtitle: "Complete clinical coverage and priority care for two adults and up to three children.",
    description: "The ultimate healthcare partnership for your family. Enjoy unlimited private GP appointments, same-day urgent pediatric slots, annual wellness screenings, and direct concierge coordinator access.",
    price: "£4,800 / year",
    duration: "Year-Round Concierge",
    isPopular: false,
    features: [
      "Unlimited private GP consultations across the year",
      "Guaranteed same-day pediatric urgent appointments",
      "Annual Executive Health Screen for both parents",
      "Annual developmental & milestone checkups for all children",
      "Direct 24/7 access to clinic triage and prescription dispatch",
      "Priority specialist referrals without waiting",
      "Dedicated Family Healthcare Concierge Manager"
    ],
    recommendedFor: "Families seeking uninterrupted, responsive, high-touch clinical continuity."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    patientName: "Victoria Sterling-Hart",
    age: 44,
    treatment: "Executive Health Assessment & Hormone Therapy",
    speciality: "Women's Health & Internal Medicine",
    date: "October 2026",
    rating: 5,
    quote: "Aurevia is in a class of its own. From the calming reception to Dr. Vance's extraordinary attentiveness, I never felt rushed. The diagnostic report was the most thorough medical document I have ever received.",
    doctorName: "Dr. Arthur Vance & Dr. Sophia Chen"
  },
  {
    id: "test-2",
    patientName: "Alastair Montgomery",
    age: 52,
    treatment: "Preventive Longevity Assessment & Cardiac Screening",
    speciality: "Preventive Health",
    date: "September 2026",
    rating: 5,
    quote: "Dr. Hayes identified early endothelial inflammation that standard NHS checkups had completely missed. The lifestyle adjustments and medication protocol reversed my markers in four months. Exemplary medicine.",
    doctorName: "Dr. Marcus Hayes"
  },
  {
    id: "test-3",
    patientName: "Helena & James Davies",
    age: 36,
    treatment: "Paediatric Allergy Care for Infant Son",
    speciality: "Paediatrics",
    date: "November 2026",
    rating: 5,
    quote: "When our nine-month-old developed severe food reactions, we were frantic. Dr. Maya Lin welcomed us into the clinic within two hours. Her gentle touch with our baby and clear scientific explanation brought instant peace of mind.",
    doctorName: "Dr. Maya Lin"
  },
  {
    id: "test-4",
    patientName: "David K. Thornton",
    age: 39,
    treatment: "Digital Mole Mapping & Surgical Excision",
    speciality: "Dermatology",
    date: "August 2026",
    rating: 5,
    quote: "Dr. Rostova caught an atypical dysplastic naevus that required removal. The procedure was completely painless and the healing was invisible within weeks. The clinic feels more like a private lounge than a medical facility.",
    doctorName: "Dr. Elena Rostova"
  },
  {
    id: "test-5",
    patientName: "Camilla Rothschild",
    age: 29,
    treatment: "Guided Biofilm Therapy & Aesthetic Dentistry",
    speciality: "Dental Care",
    date: "October 2026",
    rating: 5,
    quote: "I have avoided dentists for five years due to past trauma. Dr. Sterling and his hygienist completely cured my phobia. No pain, warm blankets, soft acoustic music, and my smile has never looked healthier.",
    doctorName: "Dr. Julian Sterling"
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "Zero Waiting Direct-to-Suite Care",
    description: "Your time is respected. Arrive and step directly into your private consultation suite without lingering in crowded waiting rooms.",
    icon: "Clock"
  },
  {
    title: "Unrushed Consultations",
    description: "Appointments range from 45 to 90 minutes, ensuring your complete narrative, symptoms, and lifestyle are meticulously explored.",
    icon: "HeartHandshake"
  },
  {
    title: "Same-Day Advanced Diagnostics",
    description: "On-site phlebotomy, 3D ultrasonography, digital dermoscopy, and point-of-care biochemistry deliver rapid, accurate clarity.",
    icon: "Microscope"
  },
  {
    title: "Board-Certified Medical Faculty",
    description: "Every Aurevia consultant has trained at premier teaching institutions and holds fellowship in prestigious Royal Colleges.",
    icon: "Award"
  },
  {
    title: "Holistic Longitudinal Aftercare",
    description: "Care continues beyond the clinic doors with digital follow-up consultations, remote tracking, and proactive biomarker check-ins.",
    icon: "ShieldCheck"
  },
  {
    title: "Boutique Restorative Environment",
    description: "Thoughtfully curated architecture with biophilic elements, acoustic privacy, and warm hospitality designed to alleviate medical anxiety.",
    icon: "Building2"
  }
];

export const CARE_PROCESS_STEPS = [
  {
    step: "01",
    title: "Thoughtful Discovery",
    description: "We begin with an in-depth conversation exploring your medical history, genetics, lifestyle, and personal wellness aspirations without time pressure."
  },
  {
    step: "02",
    title: "Precision Diagnostics",
    description: "State-of-the-art point-of-care laboratory panels, ultrasonography, or specialized imaging are conducted during your visit."
  },
  {
    step: "03",
    title: "Bespoke Action Plan",
    description: "Your consultant translates complex diagnostic data into an intuitive, prioritized medical dossier with clear milestones and actionable protocols."
  },
  {
    step: "04",
    title: "Continuous Wellness Partnership",
    description: "We walk alongside you through digital follow-ups, repeat biomarker checkpoints, and seamless adjustments as your vitality progresses."
  }
];
