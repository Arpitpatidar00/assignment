import type {
  Transaction,
  Solution,
  ComplianceFeature,
  BlogPost,
  CaseStudy,
  CaseStudyCard,
  FooterAddress,
  MarqueeItem,
  NavItem,
} from "@/types";

export const TRANSACTIONS: Transaction[] = [
  {
    id: 1,
    amount: "+$859",
    type: "positive",
    date: "10 jun 2022",
    from: "From Google",
    category: "Bonus",
  },
  {
    id: 2,
    amount: "-$59",
    type: "negative",
    date: "12 jun 2022",
    from: "To Jin",
    category: "Work",
  },
  {
    id: 3,
    amount: "+$859",
    type: "positive",
    date: "10 jun 2022",
    from: "From Google",
    category: "Salary",
  },
  {
    id: 4,
    amount: "-$479",
    type: "negative",
    date: "7 jun 2022",
    from: "To David",
    category: "Work",
  },
];

export const TRUSTED_COMPANIES: string[] = [
  "SHELLS",
  "SmartFinder",
  "Zoomerr",
  "ArtVenue",
  "kontrastr",
  "WAVESMARATHON",
];

export const SOLUTIONS: Solution[] = [
  {
    id: 1,
    title: "Core Banking CB7",
    description:
      "CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.",
    icon: "/icons/SecandSection/Vector.svg",
  },
  {
    id: 2,
    title: "Digital Banking N7",
    description:
      "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
    icon: "/icons/SecandSection/Vector (1).svg",
    dimTitle: true,
  },
  {
    id: 3,
    title: "Open Banking",
    description:
      "Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.",
    icon: "/icons/SecandSection/Vector (2).svg",
  },
  {
    id: 4,
    title: "Loan Origination System",
    tag: "NBFC",
    description:
      "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
    icon: "/icons/SecandSection/Vector (3).svg",
    dimTitle: true,
  },
  {
    id: 5,
    title: "Loan Management System",
    tag: "NBFC",
    description:
      "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
    icon: "/icons/SecandSection/Group.svg",
    dimTitle: true,
  },
];

export const FEATURES_LEFT: string[] = [
  "Customer-On Boarding",
  "Managing deposits and withdrawals",
  "Transaction management",
  "Interest Calculation",
  "Payments processing (cash, cheques, mandates, NEFT, RTGS etc)",
];

export const FEATURES_RIGHT: string[] = [
  "CRM Activities",
  "Configuring New Banking Products",
  "Loan disbursal and Loan management",
  "Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on.",
];

export const COMPLIANCE_FEATURES: ComplianceFeature[] = [
  {
    title: "Fully compliant with regulatory requirement",
    description:
      "The governance of risk management with regulations is achieved by our risk management framework that is fully integrated to work with digital bank's operational-risk protocols and procedures.",
    bullets: [
      "Pre-integrated Security System",
      "Fully Compliant With Regulatory Requirement",
      "Digitally Connected Core",
    ],
  },
  {
    title: "No legacy IT systems",
    description:
      "Our Digital Banking solution and multilayered approach help financial institutions take advantage of digital transformation by ensuring customer trust and regulatory compliance.",
    bullets: [
      "Adaptive & Intelligent API monetization",
      "Ambient User Experience",
      "Cloud-native With lower TCO",
    ],
  },
  {
    title: "No traditional branches",
    description:
      "Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing risks and optimising operational costs for a seamless branchless experience.",
    bullets: [
      "Branchless & Paperless Banking",
      "Digital Transformation Capability",
      "Optimized, Adoptable and Scalable",
    ],
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    category: "getting started",
    title: "How to transition from a traditional to a digital bank",
    author: "David Grohl",
    date: "17/08/24",
    featured: true,
  },
  {
    id: 2,
    category: "getting started",
    title: "How to transition from a traditional to a digital bank",
    author: "David Grohl",
    date: "17/08/24",
    featured: false,
  },
  {
    id: 3,
    category: "getting started",
    title: "How to transition from a traditional to a digital bank",
    author: "David Grohl",
    date: "17/08/24",
    featured: false,
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 1,
    category: "getting started",
    title: "How we help brand reach out to more people",
    description:
      "Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.\nOur API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.",
    small: true,
  },
  {
    id: 2,
    category: "getting started",
    title: "How we help brand reach out to more people",
    description:
      "Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.\nOur API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.",
    small: true,
  },
  {
    id: 3,
    category: "getting started",
    title: "How we help brand reach out to more people",
    companyLogo: "Zoomerr",
    featured: true,
  },
];

export const CASE_STUDY_CARDS: CaseStudyCard[] = [
  { id: 0, title: "How we help brand reach out to more people", company: "Zoomerr" },
  { id: 1, title: "Empowering startups to scale globally", company: "StarkTech" },
  { id: 2, title: "Optimizing payment flows for e-commerce", company: "Shopify" },
  { id: 3, title: "Streamlining digital banking solutions", company: "Finserve" },
];

export const FOOTER_SOLUTIONS: string[] = [
  "Core Banking CB7",
  "Digital Banking N7",
  "Open Banking",
  "Loan Origination System",
  "Loan Management System",
  "Digital Transformation",
];

export const FOOTER_BANKING: string[] = [
  "About Us",
  "Solutions",
  "Contact",
  "Company",
  "Careers",
  "Insights",
  "Core Team",
  "Brand Center",
];

export const FOOTER_SOCIALS: string[] = ["LinkedIn", "X"];

export const FOOTER_ADDRESSES: FooterAddress[] = [
  {
    city: "London",
    address:
      "Linktia Infosystems Ltd – CB7,\n26 Main Road Sundridge,TN14 6EP, England, United Kingdom.",
  },
  {
    city: "Dubai",
    address:
      "Linktia Infosystems Ltd – CB7,Jumeirah Business, Center 5 Cluster W, Jumeirah Lakes Towers, Dubai, United Arab Emirates",
  },
  {
    city: "India",
    address:
      "Linktia Infosystems Ltd – CB7,Nirmal, Anand Nagar, Suncity Road, Pune, Maharashtra, 411041, India",
  },
];

export const MARQUEE_ITEMS: MarqueeItem[] = [
  { brand: "N7", text: "Say", emoji: "👋", suffix: "to the new way of banking" },
  { brand: "CB7", text: "Say", emoji: "👋", suffix: "to the new way of banking" },
  { brand: "N7", text: "Say", emoji: "👋", suffix: "to the new way of banking" },
  { brand: "CB7", text: "Say", emoji: "👋", suffix: "to the new way of banking" },
];

export const NAV_ITEMS: NavItem[] = [
  { label: "solutions", hasDropdown: true },
  { label: "resources", hasDropdown: true },
  { label: "About us", hasDropdown: false },
];
