import { CompanyInfo, TrustStat, BenefitCard, ServiceDetail, ProcessStep, Testimonial, GalleryItem, FAQItem } from './types';

export const companyData: CompanyInfo = {
  name: "Alternative Electric",
  tagline: "Pakistan’s Most Trusted Solar Installer",
  rating: 4.8,
  reviewCount: 71,
  phone: "0308 6325954",
  phoneFormatted: "+923086325954",
  address: "Shaheen Chowk, Phase 7 Bahria Town, Rawalpindi",
  serviceAreas: ["Rawalpindi", "Islamabad", "Bahria Town"],
  servicesSummary: [
    "On-Grid & Hybrid Solar Systems",
    "Net Metering",
    "Residential Installations",
    "Commercial & Industrial Installations",
    "Grade-One Panels & Strengthened Structures",
    "24/7 After-Installation Support"
  ],
  usps: [
    "Most experienced solar company in Bahria Town",
    "Best customer service on a single call",
    "Premium inverters and panels",
    "Fastest net metering facility"
  ],
  whatsappUrl: "https://wa.me/923086325954?text=Hello%20Alternative%20Electric!%20I'd%20like%20a%20free%20solar%20consultation.",
  facebookUrl: "https://www.facebook.com/AlternativeElectricSolution", // Using user requested values or clean variations
  websiteUrl: "https://aesolution.pk",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3326.6961445791775!2d73.07684077631313!3d33.518342445880705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfecd696b99617%3A0xe53be0a33a0dd9ac!2sShaheen%20Chowk%2C%20Phase%207%20Bahria%20Town%2C%20Rawalpindi!5e0!3m2!1sen!2spk!4v1717080203403!5m2!1sen!2spk"
};

export const trustStats: TrustStat[] = [
  {
    id: "rating",
    label: "Google Reviews Rating",
    value: "4.8 ★",
    iconName: "Star"
  },
  {
    id: "clients",
    label: "Happy Clients",
    value: "71+ Certified",
    iconName: "Users"
  },
  {
    id: "rank",
    label: "Bahria Town's Premium Installer",
    value: "#1 Choice",
    iconName: "Award"
  },
  {
    id: "experience",
    label: "After-Install Support",
    value: "24/7 Live",
    iconName: "Clock"
  }
];

export const benefits: BenefitCard[] = [
  {
    id: "premium",
    title: "Premium Grade-One Quality",
    description: "We use only superior Tier-1 solar panels paired with world-class inverters (Solis, Growatt, Huawei, Knox) designed to resist harsh extreme summer heat while maximizing high-yield generation.",
    iconName: "ShieldCheck"
  },
  {
    id: "experts",
    title: "Expert Engineering Team",
    description: "Our certified specialist engineers and technicians carry out high-standard custom structure engineering, absolute waterproofing and optimal angle configuration tailored directly to Rawalpindi's coordinate specs.",
    iconName: "Wrench"
  },
  {
    id: "net-metering",
    title: "Fastest Net Metering Facility",
    description: "Skip administrative stress and endless delays. We manage the entire NEPRA Net Metering process hands-free so you can start selling back excess electricity to the grid and reduce bills to negative in weeks.",
    iconName: "Zap"
  },
  {
    id: "support",
    title: "24/7 Dedicated Support",
    description: "Our relationship doesn't end after installation. Experience the region's best and fastest customer support on a single direct phone call. Active maintenance checkups keep your efficiency optimized.",
    iconName: "Headphones"
  }
];

export const services: ServiceDetail[] = [
  {
    id: "residential",
    title: "Residential Solar Systems",
    subtitle: "Zero-Electricity Bill Living for Modern Villas",
    shortDesc: "Premium residential packages designed to eliminate utility bills, keep cooling appliances active, and add luxury value to your home with beautiful sleek panels.",
    detailedDesc: "Take back control of your energy costs. Our premium residential solutions are customized for Rawalpindi and Islamabad's luxury residences, specifically Bahria Town properties. We design ultra-quiet, highly balanced systems ranging from 5kW to 20kW+ that seamlessly handle multiple air conditioners, refrigerator pumps, and smart home modules. With durable waterproof mounting and certified safety circuits, we protect both your family and your aesthetic standard.",
    features: [
      "Custom structural modeling to match your roof layout",
      "Full high-efficiency support for dual inverter ACs & pumps",
      "High-yield Tier-1 premium monocrystalline PV panels",
      "Auto-switching smart storage batteries for load-shedding relief"
    ],
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070"
  },
  {
    id: "commercial",
    title: "Commercial & Industrial Solar",
    subtitle: "Massive Bottom-Line Savings & Carbon Leadership",
    shortDesc: "Heavy-duty three-phase systems built for schools, plazas, commercial centers, and factories to slash power overheads and optimize production uptime.",
    detailedDesc: "Energy overhead is the single largest expense variable for businesses in Pakistan today. We engineer and commission commercial-grade solar arrays designed for complex, high-voltage commercial loads. From structural weight analysis of factory roofs to optimizing active generation matrices, our corporate engineering layouts deliver the shortest payback periods and massive long-term operations savings.",
    features: [
      "Extensive commercial rooftop load and structural audits",
      "Robust high-power string inverters with real-time analytics",
      "Smooth integration with heavy commercial diesel generators",
      "Substantial tax benefits and green capital depreciation support"
    ],
    imageUrl: "https://images.unsplash.com/photo-1548613053-22087dd8edb8?q=80&w=2070"
  },
  {
    id: "hybrid",
    title: "Hybrid & On-Grid Systems",
    subtitle: "Uninterrupted Power + Active Bill Offset",
    shortDesc: "The ultimate combination of modern solar battery backup and grid synergy to ensure you never experience blackout seconds while maximizing grid export credits.",
    detailedDesc: "Choose the exact balance of grid export synergy and modern energy independence. Our On-Grid systems are optimized to export massive energy surpluses to NEPRA under net metering. Our hybrid systems pair the powerful export functionality with luxury lithium-ion battery blocks (like BYD or custom tall tubular packs) to keep your home or plaza fully energized during sudden load-shedding and grid fluctuations.",
    features: [
      "Inverters configured with dynamic grid back-feed controls",
      "Premium lithium battery banks with 10+ year lifespan options",
      "Intelligent mobile tracking apps for real-time monitoring",
      "Surge protection and copper earthing grounding systems"
    ],
    imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072"
  },
  {
    id: "net-metering",
    title: "Net Metering Facility",
    subtitle: "Turn Your Electric Meter Backwards legally",
    shortDesc: "Complete turn-key administration of NEPRA licensing and dual-directional meter installation to earn credits from the grid.",
    detailedDesc: "Under NEPRA's net metering regulations, whatever power you produce but don't consume is fed directly back into the WAPDA/IESCO grid. The utility credits your account, meaning you can easily achieve net-negative bills where the utility owes you! We handle 100% of the red-tape, paperwork, design submittals, load verification, and utility coordination to secure your bi-directional meter.",
    features: [
      "100% hands-free processing of IESCO/NEPRA application steps",
      "Fast-tracked commercial drawing submittals & certifications",
      "Bidirectional smart-meter provisioning and testing",
      "Seamless billing transition support to guarantee proper credits"
    ],
    imageUrl: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069"
  }
];

export const processSteps: ProcessStep[] = [
  {
    stepNumber: 1,
    title: "Consultation & Audit",
    description: "Our lead solar engineers visit your site in Bahria Town, Rawalpindi or Islamabad to inspect your rooftop area, verify structural strength, evaluate shadow patterns, and analyze your historic IESCO electricity bills.",
    duration: "Day 1-2",
    iconName: "FileSpreadsheet"
  },
  {
    stepNumber: 2,
    title: "Bespoke System Design",
    description: "We generate a comprehensive 3D system schematic detailing exact shade mitigation heights, load configurations, panel orientations, and select premium inverters tailored to your energy footprint and budget.",
    duration: "Day 3-5",
    iconName: "DraftingComp"
  },
  {
    stepNumber: 3,
    title: "Precision Installation",
    description: "Our certified installation mechanics mount robust, custom-welded structural steel components and lay premium Grade-One PV arrays with absolute waterproofing, strict waterproofing seals, and premium active and passive electrical grounding.",
    duration: "Day 6-10",
    iconName: "Hammer"
  },
  {
    stepNumber: 4,
    title: "Net Metering & Live Support",
    description: "We conclude government inspects, install your bi-directional smart meter, boot up continuous system cloud monitoring apps, and initiate our legendary 24/7 direct customer support service.",
    duration: "Day 12-21",
    iconName: "CheckCircle"
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    author: "Malik Jahangir",
    role: "Villa Owner",
    location: "Phase 7 Bahria Town, Rawalpindi",
    rating: 5,
    date: "April 2026",
    text: "Alternative Electric is genuinely the most professional company I have dealt with in Bahria Town. They completed my 15kW hybrid system with pristine steel structure structures. Customer support answered my call on Sunday within two rings to help with the mobile app setup. My IESCO bill has gone from 95,000 PKR to negative! Highly recommended.",
    verified: true
  },
  {
    id: "t2",
    author: "Dr. Farah Naeem",
    role: "Residential Client",
    location: "Phase 4 Bahria Town, Rawalpindi",
    rating: 5,
    date: "March 2026",
    text: "We installed a 10kW On-Grid solar package and the team handled the Net Metering process flawlessly. No extra fees, no endless delays. They finished in just 10 days from payment to final bidirectional meter syncing. It has been incredibly satisfying watching the meter spin backward during high daylight hours.",
    verified: true
  },
  {
    id: "t3",
    author: "Chaudhary Bashir Ahmed",
    role: "Business Owner, Bashir Fabrics",
    location: "Saddar, Rawalpindi",
    rating: 5,
    date: "May 2026",
    text: "For commercial operations, uptime and absolute solid waterproofing are everything. Alternative Electric installed a 50kW array on our commercial plaza. Despite the record-breaking Rawalpindi monsoon storms, we haven't experienced a single drop of seepage, and our operating overheads are slashed by almost 68%. Extreme expertise.",
    verified: true
  },
  {
    id: "t4",
    author: "Zainab Malik",
    role: "Luxury Residence",
    location: "Sector F-11, Islamabad",
    rating: 5,
    date: "February 2026",
    text: "Excellent aesthetic work. I was concerned about the look of panels on our modern terrace, but their custom-fitted flush-mount design is beautiful and sleek. Absolute premium service. You pay for peace of mind, and that's exactly what their 24/7 responsiveness delivers.",
    verified: true
  },
  {
    id: "t5",
    author: "Usman Ghani",
    role: "Villa Owner",
    location: "Phase 8 Bahria Town, Rawalpindi",
    rating: 5,
    date: "January 2026",
    text: "Alternative Electric installed my 12kW structure. Fantastic customer service on a single call. I called them at night during a sector-wide blackout, and their agent guided me patiently through the hybrid backup configuration. Professional, transparent, and completely honest pricing.",
    verified: true
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "15kW Luxury Hybrid Villa Layout",
    location: "Phase 7 Bahria Town",
    capacity: "15kW Hybrid System",
    imageUrl: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=2070",
    category: "hybrid"
  },
  {
    id: "g2",
    title: "10kW Modern Residential Array",
    location: "Phase 4 Bahria Town",
    capacity: "10kW On-Grid",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070",
    category: "residential"
  },
  {
    id: "g3",
    title: "50kW Corporate Plaza Installation",
    location: "Saddar Commercial District",
    capacity: "50kW On-Grid Commercial",
    imageUrl: "https://images.unsplash.com/photo-1548613053-22087dd8edb8?q=80&w=2070",
    category: "commercial"
  },
  {
    id: "g4",
    title: "20kW High-Efficiency Custom Truss Setup",
    location: "Sector E-11, Islamabad",
    capacity: "20kW Hybrid",
    imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072",
    category: "hybrid"
  },
  {
    id: "g5",
    title: "12kW Clean Rooftop Mount",
    location: "Phase 8 Bahria Town",
    capacity: "12kW On-Grid",
    imageUrl: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=2072",
    category: "residential"
  },
  {
    id: "g6",
    title: "Custom Battery Backup & Smart Inverter Node",
    location: "Phase 3 Bahria Town",
    capacity: "Smart Solar Hub",
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070",
    category: "hybrid"
  }
];

export const faqs: FAQItem[] = [
  {
    id: "faq1",
    question: "How long does the Net Metering process take in Rawalpindi/Islamabad?",
    answer: "Typically, the Net Metering registration and meter replacement process with IESCO (Islamabad Electric Supply Company) and NEPRA takes around 3 to 4 weeks. Alternative Electric manages 100% of the licensing, approvals, physical inspections, and bi-directional smart-meter setup so the entire transition is completely hands-free for you.",
    category: "Net Metering"
  },
  {
    id: "faq2",
    question: "What is the difference between an On-Grid and a Hybrid Solar System?",
    answer: "An On-Grid system focuses solely on reducing bills by exporting all surplus generation back to WAPDA. It does not contain battery backups and pauses operation during load-shedding for utility safety. A Hybrid system combines solar generation, grid export capability, and high-tech batteries (lithium or tubular) to deliver seamless backup electricity during blackouts while continuing to reduce your net billing.",
    category: "Systems"
  },
  {
    id: "faq3",
    question: "Do you use Grade-One/Tier-1 Panels? Why is this critical?",
    answer: "Yes, we exclusively install A-Grade premium Tier-1 manufacturers (such as Longi, Jinko, Canadian Solar, or JA Solar). These carry certified structural seals and offer a 25-year performance warranty. Clean Grade-One cells produce maximum output during Pakistan's peak summer months and degrade far slower under heavy thermal stress compared to lower-grade alternative panel imports.",
    category: "Quality"
  },
  {
    id: "faq4",
    question: "What kind of structural strength and storm protection do you guarantee?",
    answer: "We manufacture custom, heavily-strengthened, hot-dip galvanized steel mounting structures. These are elevated using rigorous RCC foundation concrete blocks and anti-rust coatings, engineered specifically to withstand Pakistan's high wind-loads, monsoon storms, and Rawalpindi convective microburst downpours without lifting or leaking.",
    category: "Installation"
  },
  {
    id: "faq5",
    question: "Are there any hidden costs or maintenance fees?",
    answer: "None. All our luxury solar quotes are 100% transparent and fully comprehensive—covering initial site audit, engineering blueprints, full material delivery, structural fabrication, complete earthing systems, premium wire shielding, IESCO Net Metering processing, and 1 full year of proactive system maintenance. A single upfront price for maximum peace of mind.",
    category: "Pricing"
  }
];
