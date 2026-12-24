import {
  ShoppingCart, Building2, Hotel, Home, Sparkles, Phone, Car, Heart,
  GraduationCap, Plane, Factory, Utensils, Briefcase, Stethoscope, Shield
} from "lucide-react";

const GCP_ASSETS_URL = process.env.NEXT_PUBLIC_GCP_ASSETS_URL || "https://storage.googleapis.com/acmevoice-website-assets";

export const industries = [
  {
    id: "sales-b2b",
    name: "Sales & B2B",
    icon: Briefcase,
    shortDesc: "Close deals faster with AI-powered outreach",
    problems: [
      "Slow lead response times losing hot prospects",
      "Inconsistent follow-ups across sales team",
      "High cost per qualified lead",
      "Limited capacity for outbound calls"
    ],
    solutions: [
      "Instant lead qualification & routing",
      "Automated follow-up sequences",
      "24/7 outbound calling capability",
      "Real-time sales coaching insights"
    ],
    metrics: [
      { label: "Faster response", value: "3-5x" },
      { label: "More qualified leads", value: "65%" },
      { label: "Cost reduction", value: "45%" }
    ],
    testimonial: {
      quote: "Acmevoice helped us 3x our qualified pipeline in just 2 months.",
      author: "Ahmed K.",
      role: "VP Sales",
      company: "TechFlow MENA"
    }
  },
  {
    id: "finance-support",
    name: "Finance Support",
    icon: Building2,
    shortDesc: "Resolve customer queries without agent overload.",
    problems: [
      "Slow response to account inquiries",
      "Overloaded agents during peak EMI periods",
      "Inconsistent support routing",
      "Manual handling of routine queries"
    ],
    solutions: [
      "Automated account inquiries",
      "EMI updates & payment assistance",
      "Smart support routing & escalation",
      "24/7 self-service portal"
    ],
    metrics: [
      { label: "Query resolution", value: "85%" },
      { label: "Agent load", value: "-40%" },
      { label: "Response time", value: "<10s" }
    ],
    testimonial: {
      quote: "Our support operation is finally scalable without adding more headcount.",
      author: "Sarah M.",
      role: "COO",
      company: "Gulf Finance Corp"
    },
    audioSrc: `${GCP_ASSETS_URL}/audios/India/Finance.mp4`,
  },
  /*
    {
      id: "collections",
      name: "Collections",
      icon: Heart,
      shortDesc: "Improve recovery rates with consistent follow-ups.",
      problems: [
        "Inconsistent payment reminders",
        "High volume of follow-up calls",
        "Complex escalation paths",
        "Poor recovery rates from manual efforts"
      ],
      solutions: [
        "Automated repayment reminders",
        "Consistent follow-up sequences",
        "Smart escalation logic",
        "Data-driven recovery optimization"
      ],
      metrics: [
        { label: "Recovery rate", value: "+35%" },
        { label: "Follow-up speed", value: "10x" },
        { label: "Staff efficiency", value: "+60%" }
      ],
      testimonial: {
        quote: "Automation in collections has directy impacted our bottom line.",
        author: "Khalid R.",
        role: "Finance Director",
        company: "Credit Solutions ME"
      }
    },
  */
  {
    id: "retail",
    name: "Retail",
    icon: ShoppingCart,
    shortDesc: "Keep customers informed at every order milestone.",
    problems: [
      "Customers calling for order status",
      "Delivery delay complaints",
      "Ineffective loyalty outreach",
      "High support costs during sales"
    ],
    solutions: [
      "Automated order milestone updates",
      "Real-time delivery alerts",
      "Proactive loyalty outreach",
      "Scaling support effortlessly"
    ],
    metrics: [
      { label: "Order inquiries", value: "-70%" },
      { label: "Loyalty engagement", value: "+45%" },
      { label: "CSAT score", value: "4.9/5" }
    ],
    testimonial: {
      quote: "Our customers love being informed throughout their journey.",
      author: "Fatima A.",
      role: "Head of CX",
      company: "ShopDirect ME"
    },
    audioSrc: `${GCP_ASSETS_URL}/audios/India/Ecom.mp4`,
    saudiAudioSrc: `${GCP_ASSETS_URL}/audios/Saudi/dkhoun-2.mp4`,
  },
  {
    id: "insurance",
    name: "Insurance",
    icon: Shield,
    shortDesc: "Steamline claims and policy inquiries effortlessly.",
    problems: [
      "Slow claims processing times",
      "Manual policy update requests",
      "Inconsistent premium reminders",
      "Complex support routing"
    ],
    solutions: [
      "Automated claims inquiries",
      "Instant policy updates",
      "Smart premium reminders",
      "Efficient support routing"
    ],
    metrics: [
      { label: "Claims handled", value: "+40%" },
      { label: "Response speed", value: "5x" },
      { label: "Support efficiency", value: "+35%" }
    ],
    testimonial: {
      quote: "Claims processing is now seamless. Our customers get answers in seconds.",
      author: "Hassan B.",
      role: "Operations Director",
      company: "Tawuniya Insurance"
    },
    saudiAudioSrc: `${GCP_ASSETS_URL}/audios/Saudi/tawuniya-2.mp4`,
  },
  {
    id: "hospitality",
    name: "Hospitality",
    icon: Hotel,
    shortDesc: "Never miss a booking or guest request.",
    problems: [
      "Missed booking inquiries after hours",
      "Slow response to guest requests",
      "Inconsistent concierge service",
      "High front desk workload"
    ],
    solutions: [
      "24/7 booking automation",
      "Smart guest request handling",
      "Automated concierge workflows",
      "Seamless staff coordination"
    ],
    metrics: [
      { label: "Direct bookings", value: "+35%" },
      { label: "Guest satisfaction", value: "+34%" },
      { label: "Staff efficiency", value: "+50%" }
    ],
    testimonial: {
      quote: "Our guests love the instant, personalized service. Reviews improved dramatically.",
      author: "Olivia P.",
      role: "General Manager",
      company: "The Grand Resort"
    },
    audioSrc: `${GCP_ASSETS_URL}/audios/India/Hospitality.mp4`,
  },
  {
    id: "real-estate",
    name: "Real Estate",
    icon: Home,
    shortDesc: "Never miss a lead, close faster",
    problems: [
      "Leads going cold from slow response",
      "Agents overwhelmed with inquiries",
      "Scheduling conflicts for viewings",
      "International buyer communication"
    ],
    solutions: [
      "Instant lead qualification",
      "Automated viewing scheduling",
      "24/7 property information",
      "Multi-language buyer support"
    ],
    metrics: [
      { label: "Lead conversion", value: "+45%" },
      { label: "Response time", value: "<30s" },
      { label: "Viewings booked", value: "+60%" }
    ],
    testimonial: {
      quote: "We went from missing 40% of leads to capturing 95%. Game changer.",
      author: "Khalid R.",
      role: "Sales Director",
      company: "Prime Properties UAE"
    }
  },
  {
    id: "beauty-luxury",
    name: "Beauty & Luxury",
    icon: Sparkles,
    shortDesc: "Deliver premium experiences at scale",
    problems: [
      "VIP clients expecting instant service",
      "Complex appointment scheduling",
      "Personalization at scale challenges",
      "Brand voice consistency"
    ],
    solutions: [
      "White-glove AI concierge service",
      "Smart appointment management",
      "Customer preference memory",
      "Branded voice customization"
    ],
    metrics: [
      { label: "Booking efficiency", value: "+70%" },
      { label: "Client retention", value: "+25%" },
      { label: "Revenue per client", value: "+30%" }
    ],
    testimonial: {
      quote: "Acmevoice maintains our luxury brand voice perfectly. Clients can't tell it's AI.",
      author: "Layla S.",
      role: "Brand Director",
      company: "Velvet Beauty Group"
    }
  },
  /*
    {
      id: "utilities",
      name: "Utilities",
      icon: Phone,
      shortDesc: "Handle high-volume customer calls without service breakdowns.",
      problems: [
        "Massive call volumes during outages",
        "Billing inquiry backlogs",
        "Complexity in technical support",
        "Slow escalation of critical issues"
      ],
      solutions: [
        "Automated outage updates",
        "Self-service billing queries",
        "Smart escalation logic",
        "Proactive service alerts"
      ],
      metrics: [
        { label: "Resolution rate", value: "88%" },
        { label: "Support cost", value: "-60%" },
        { label: "CSAT score", value: "4.7/5" }
      ],
      testimonial: {
        quote: "Even during peak outages, every customer gets an instant update.",
        author: "Nasser T.",
        role: "CTO",
        company: "Connect Utilities"
      }
    },
  */
  {
    id: "automotive",
    name: "Automotive",
    icon: Car,
    shortDesc: "Accelerate sales and service",
    problems: [
      "Lead follow-up delays",
      "Service appointment no-shows",
      "Parts availability inquiries",
      "Test drive scheduling"
    ],
    solutions: [
      "Instant lead engagement",
      "Automated service reminders",
      "Parts availability checking",
      "Smart test drive scheduling"
    ],
    metrics: [
      { label: "Test drives booked", value: "+55%" },
      { label: "Service retention", value: "+40%" },
      { label: "Lead-to-sale", value: "+35%" }
    ],
    testimonial: {
      quote: "Acmevoice books more test drives than our entire BDC team combined.",
      author: "Hassan M.",
      role: "Dealer Principal",
      company: "AutoHouse UAE"
    }
  },
  {
    id: "healthcare",
    name: "Healthcare",
    icon: Stethoscope,
    shortDesc: "Reduce front-desk load while improving patient response.",
    problems: [
      "Front-desk scheduling bottlenecks",
      "Patient follow-up delays",
      "Manual appointment confirmations",
      "Reminders taking too much time"
    ],
    solutions: [
      "Automated appointment scheduling",
      "Seamless visit confirmations",
      "Instant patient reminders",
      "24/7 front-desk assistance"
    ],
    metrics: [
      { label: "No-show reduction", value: "-45%" },
      { label: "Patient satisfaction", value: "92%" },
      { label: "Admin time saved", value: "60%" }
    ],
    testimonial: {
      quote: "Our patients love the convenience. Staff finally have time for patient care.",
      author: "Dr. Reem A.",
      role: "Medical Director",
      company: "HealthFirst Clinics"
    },
    audioSrc: `${GCP_ASSETS_URL}/audios/India/Healthcare.mp4`,
    saudiAudioSrc: `${GCP_ASSETS_URL}/audios/Saudi/Delta-Medicine-Labs.mp3`,
  },
  {
    id: "education",
    name: "Education",
    icon: GraduationCap,
    shortDesc: "Engage students and parents seamlessly",
    problems: [
      "Admission inquiry overload",
      "Parent communication challenges",
      "Fee collection follow-ups",
      "Event information distribution"
    ],
    solutions: [
      "Automated admission assistance",
      "Multi-channel parent updates",
      "Smart fee reminders",
      "Event registration handling"
    ],
    metrics: [
      { label: "Inquiry handling", value: "+300%" },
      { label: "Parent satisfaction", value: "94%" },
      { label: "Fee collection", value: "+25%" }
    ],
    testimonial: {
      quote: "Admissions season is no longer stressful. Acmevoice handles thousands of inquiries.",
      author: "Dr. Amina K.",
      role: "Registrar",
      company: "International Academy Dubai"
    }
  },
  {
    id: "travel-tourism",
    name: "Travel & Tourism",
    icon: Plane,
    shortDesc: "Inspire and assist travelers 24/7",
    problems: [
      "Booking assistance after hours",
      "Itinerary changes and cancellations",
      "Multi-language traveler support",
      "Peak season overwhelming"
    ],
    solutions: [
      "24/7 booking modifications",
      "Real-time travel updates",
      "Support in traveler's language",
      "Infinite scalability"
    ],
    metrics: [
      { label: "Booking conversions", value: "+40%" },
      { label: "Support cost", value: "-50%" },
      { label: "Traveler NPS", value: "+35" }
    ],
    testimonial: {
      quote: "Peak season used to be chaos. Now Acmevoice handles it beautifully.",
      author: "Youssef B.",
      role: "Operations Head",
      company: "Desert Adventures"
    }
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: Factory,
    shortDesc: "Streamline B2B communications",
    problems: [
      "Order status inquiries overwhelming staff",
      "Quote requests piling up",
      "Supplier coordination challenges",
      "Technical specification questions"
    ],
    solutions: [
      "Automated order tracking",
      "Instant quote generation",
      "Supplier communication hub",
      "Technical spec assistant"
    ],
    metrics: [
      { label: "Quote response", value: "-80% time" },
      { label: "Order inquiries", value: "90% automated" },
      { label: "Staff productivity", value: "+40%" }
    ],
    testimonial: {
      quote: "Our sales team now focuses on closing deals, not answering status calls.",
      author: "Mohammed S.",
      role: "Sales Manager",
      company: "Gulf Manufacturing Co"
    }
  },
  {
    id: "fnb-restaurants",
    name: "F&B & Restaurants",
    icon: Utensils,
    shortDesc: "Serve more, with fewer missed calls",
    problems: [
      "Reservation calls during rush hours",
      "Order taking errors",
      "Delivery coordination",
      "Event and catering inquiries"
    ],
    solutions: [
      "Automated reservations",
      "Perfect order taking",
      "Delivery status updates",
      "Event booking assistance"
    ],
    metrics: [
      { label: "Reservations captured", value: "+45%" },
      { label: "Order accuracy", value: "99.5%" },
      { label: "Staff time saved", value: "30hrs/week" }
    ],
    testimonial: {
      quote: "No more missed reservations. Every call is answered perfectly.",
      author: "Chef Karim",
      role: "Owner",
      company: "Saffron Kitchen"
    }
  }
];

export const comparisonMetrics = {
  traditional: {
    responseTime: "2-5 min",
    callDuration: "8-12 min",
    costPerCall: "$8-15",
    satisfaction: "72%",
    firstContact: "65%",
    availability: "8-10 hrs"
  },
  acmevoice: {
    responseTime: "<5 sec",
    callDuration: "3-5 min",
    costPerCall: "$0.50-2",
    satisfaction: "92%",
    firstContact: "87%",
    availability: "24/7/365"
  }
};

export const testimonials = [
  {
    quote: "Acmevoice transformed our customer service. We went from 60% first-call resolution to 92%. The ROI was visible within the first month.",
    author: "Ahmed Al-Rashid",
    role: "Chief Customer Officer",
    company: "Emirates Digital Solutions",
    logo: "/placeholder.svg",
    metric: "60% cost reduction",
    rating: 5
  },
  {
    quote: "The multilingual capabilities are incredible. Our guests from 40+ countries all receive service in their preferred language.",
    author: "Sarah Chen",
    role: "VP of Guest Experience",
    company: "Luxury Hotels Group",
    logo: "/placeholder.svg",
    metric: "34% higher satisfaction",
    rating: 5
  },
  {
    quote: "We closed 40% more deals after implementing Acmevoice. The speed of lead response made all the difference.",
    author: "Khalid Hassan",
    role: "Sales Director",
    company: "Prime Real Estate",
    logo: "/placeholder.svg",
    metric: "40% more deals",
    rating: 5
  },
  {
    quote: "Black Friday used to be a nightmare. This year, Acmevoice handled 50,000 calls flawlessly. Zero customer complaints.",
    author: "Fatima Al-Sayed",
    role: "Head of Operations",
    company: "ShopDirect MENA",
    logo: "/placeholder.svg",
    metric: "50K calls handled",
    rating: 5
  }
];

export const pricingPlans = [
  {
    name: "Starter",
    price: "$299",
    period: "/month",
    description: "Perfect for small businesses getting started with AI",
    conversations: "1,000 conversations/month",
    agents: "1 AI agent",
    features: [
      "Basic analytics dashboard",
      "Email support",
      "5 language support",
      "Standard voice quality",
      "API access",
      "Basic integrations"
    ],
    cta: "Start Free Trial",
    popular: false
  },
  {
    name: "Professional",
    price: "$999",
    period: "/month",
    description: "For growing businesses needing advanced capabilities",
    conversations: "10,000 conversations/month",
    agents: "5 AI agents",
    features: [
      "Advanced analytics & insights",
      "Priority support (24/7)",
      "15+ language support",
      "HD voice quality",
      "Full API access",
      "All integrations",
      "Custom voice training",
      "Sentiment analysis"
    ],
    cta: "Start 14-Day Trial",
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations with complex requirements",
    conversations: "Unlimited conversations",
    agents: "Unlimited AI agents",
    features: [
      "Enterprise analytics suite",
      "Dedicated success manager",
      "All languages + custom",
      "Ultra-HD voice quality",
      "Custom API development",
      "Custom integrations",
      "On-premise deployment",
      "SLA guarantees",
      "Security audit support"
    ],
    cta: "Contact Sales",
    popular: false
  }
];

export const faqItems = [
  {
    question: "What is Acmevoice and how does it work?",
    answer: "Acmevoice is an enterprise voice AI platform that powers intelligent voice agents for inbound and outbound calls. It uses speech recognition, natural language understanding, and business logic to listen to callers, understand intent, and take actions such as answering queries, booking appointments, qualifying leads, or routing calls, all without human intervention."
  },
  {
    question: "What business problems does Acmevoice solve?",
    answer: "Acmevoice helps businesses reduce call handling costs, eliminate IVR friction, and scale customer interactions without increasing headcount. It is commonly used for customer support automation, sales qualification, appointment scheduling, and information delivery across high-volume call workflows.",
  },
  {
    question: "How is Acmevoice different from traditional IVRs and other voice AI platforms?",
    answer: "Unlike rule-based IVRs, Acmevoice understands natural conversation, supports context across turns, and can take real actions instead of just routing calls. Compared to generic voice AI tools, Acmevoice is designed for enterprise deployment with configurable workflows, integrations, analytics, and scalability built in."
  },
  {
    question: "How long does it take to implement Acmevoice and go live?",
    answer: "Most deployments go live within days to a few weeks, depending on use-case complexity and integrations. The platform is designed for rapid configuration rather than long custom development cycles."
  },
  {
    question: "Does Acmevoice integrate with existing telephony and business systems?",
    answer: "Acmevoice integrates with existing telephony providers, CRMs, ticketing systems, and internal databases through APIs and connectors, allowing it to read and write data as part of live voice conversations.",
  },
  {
    question: "How is Acmevoice priced, and how does it scale with usage?",
    answer: "Acmevoice follows a usage-based pricing model, typically based on call volume or call minutes. This allows businesses to start small and scale seamlessly as call volumes increase, without fixed infrastructure or staffing costs.",
  }
];

export const resources = [
  {
    type: "Introduction",
    industry: "Enterprise AI",
    title: "What Is Voice AI? Capabilities, Limitations, and Common Misconceptions",
    summary: "What is Voice AI, and how do voice AI agents work for enterprises? Learn key capabilities, limitations, and common misconceptions before adopting voice AI.",
    slug: "what-is-voice-ai",
    duration: "5 min read",
    image: `${GCP_ASSETS_URL}/images/blogs/what-is-voice-ai.png`
  },
  {
    type: "Strategy",
    industry: "Enterprise AI",
    title: "Why Enterprises Are Replacing Traditional IVR With Voice AI",
    summary: "Why are enterprises replacing IVR with voice AI agents? Learn how voice AI agents for enterprises outperform traditional IVR in cost, CX, and scale.",
    slug: "why-enterprises-replace-ivr",
    duration: "6 min read",
    image: `${GCP_ASSETS_URL}/images/blogs/ivr-vs-voice-ai.png`
  },
  {
    type: "Architecture",
    industry: "Enterprise AI",
    title: "How Conversational Voice AI Works Within Enterprise Systems",
    summary: "How do voice AI agents work inside enterprise systems? Learn how voice AI agents for enterprises integrate with data, workflows, and infrastructure.",
    slug: "how-voice-ai-works-enterprise",
    duration: "7 min read",
    image: `${GCP_ASSETS_URL}/images/blogs/voice-ai-architecture.png`
  },
  {
    type: "Strategy",
    industry: "Automation Strategy",
    title: "Voice AI vs Chatbots: Selecting the Right Automation Interface",
    summary: "Voice AI agents or chatbots? Learn how enterprises choose between voice AI agents and chatbots based on use cases, cost, CX, and automation outcomes.",
    slug: "voice-ai-vs-chatbots",
    duration: "6 min read",
    image: `${GCP_ASSETS_URL}/images/blogs/voice-ai-vs-chatbots.png`
  }
];

export const companyStats = [
  { value: "500+", label: "Enterprise Clients" },
  { value: "45M+", label: "Calls per Month" },
  { value: "15+", label: "Languages Supported" },
  { value: "99.99%", label: "Uptime SLA" }
];

export const successMetrics = [
  { value: "87%", label: "First Call Resolution" },
  { value: "3.2x", label: "Faster Deal Closure" },
  { value: "64%", label: "Lower OpEx" },
  { value: "4.8/5", label: "Average Rating" }
];

export const teamMembers = [
  {
    name: "Dr. Nadia Al-Rashid",
    role: "CEO & Co-Founder",
    bio: "Former Google AI researcher, 15+ years in enterprise AI",
    image: "/placeholder.svg"
  },
  {
    name: "Omar Hassan",
    role: "CTO & Co-Founder",
    bio: "Ex-Amazon, architect of voice systems at scale",
    image: "/placeholder.svg"
  },
  {
    name: "Sarah Chen",
    role: "Chief Product Officer",
    bio: "Product leader from Salesforce and Microsoft",
    image: "/placeholder.svg"
  },
  {
    name: "Ahmed Khalil",
    role: "VP Engineering",
    bio: "Built ML infrastructure at Uber and Stripe",
    image: "/placeholder.svg"
  },
  {
    name: "Dr. Fatima Zahra",
    role: "Head of AI Research",
    bio: "PhD MIT, NLP specialist with 50+ publications",
    image: "/placeholder.svg"
  },
  {
    name: "James Mitchell",
    role: "Chief Revenue Officer",
    bio: "Scaled revenue at 3 unicorn startups",
    image: "/placeholder.svg"
  }
];

export const productFeatures = {
  core: [
    {
      title: "Natural Conversations",
      description: "Human-like dialogue with context awareness, interruption handling, and natural turn-taking."
    },
    {
      title: "Multi-Language Support",
      description: "15+ languages with dialect recognition. Switch languages mid-conversation seamlessly."
    },
    {
      title: "Ultra-Low Latency",
      description: "Sub-300ms response times for natural, flowing conversations without awkward pauses."
    },
    {
      title: "Omnichannel Ready",
      description: "Voice, chat, SMS, WhatsApp, and more from a single platform."
    }
  ],
  ai: [
    {
      title: "Intent Detection",
      description: "Advanced NLU to understand customer intent with 98%+ accuracy."
    },
    {
      title: "Sentiment Analysis",
      description: "Real-time emotion detection to adapt tone and escalate when needed."
    },
    {
      title: "Next-Best-Action",
      description: "AI recommends optimal responses based on context and business rules."
    },
    {
      title: "Continuous Learning",
      description: "Models improve automatically from every conversation."
    }
  ],
  integrations: [
    { name: "Salesforce", category: "CRM" },
    { name: "HubSpot", category: "CRM" },
    { name: "Zendesk", category: "Support" },
    { name: "Oracle", category: "ERP" },
    { name: "SAP", category: "ERP" },
    { name: "Shopify", category: "E-commerce" },
    { name: "Opera PMS", category: "Hospitality" },
    { name: "Twilio", category: "Communications" }
  ],
  analytics: [
    {
      title: "Real-Time Dashboard",
      description: "Live metrics on call volume, resolution rates, sentiment trends, and more."
    },
    {
      title: "Conversation Insights",
      description: "Deep analytics on topics, patterns, and customer behavior."
    },
    {
      title: "Custom Reports",
      description: "Build and schedule reports tailored to your KPIs."
    },
    {
      title: "Export & API",
      description: "Export data or connect to your BI tools via API."
    }
  ],
  security: [
    {
      title: "SOC 2 Type II",
      description: "Certified compliance with enterprise security standards."
    },
    {
      title: "ISO 27001",
      description: "International information security certification."
    },
    {
      title: "GDPR Compliant",
      description: "Full compliance with EU data protection regulations."
    },
    {
      title: "Encryption",
      description: "AES-256 encryption at rest, TLS 1.3 in transit."
    },
    {
      title: "Role-Based Access",
      description: "Granular permissions and audit logging."
    },
    {
      title: "Data Residency",
      description: "Choose where your data lives: UAE, Saudi, EU, or US."
    }
  ],
  deployment: [
    {
      title: "Cloud",
      description: "Fully managed SaaS deployment with automatic updates and scaling.",
      features: ["Instant setup", "Auto-scaling", "Managed updates"]
    },
    {
      title: "Hybrid",
      description: "Voice processing on-premise with cloud analytics and management.",
      features: ["Data stays local", "Cloud management", "Best of both"]
    },
    {
      title: "On-Premise",
      description: "Complete deployment within your infrastructure for maximum control.",
      features: ["Full control", "Air-gapped option", "Custom SLAs"]
    }
  ]
};
