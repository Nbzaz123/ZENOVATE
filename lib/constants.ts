/* ========================================
   ZENOVATE SOLUTIONS — Data Constants
   Adobe Creative Cloud Premium Website
   ======================================== */

// ---- Adobe Products ----
export interface AdobeProduct {
  name: string;
  abbr: string;
  tagline: string;
  description: string;
  color: string;
  bgColor: string;
  category: "design" | "video" | "web" | "document" | "3d" | "photo";
}

export const ADOBE_PRODUCTS: AdobeProduct[] = [
  {
    name: "Photoshop",
    abbr: "Ps",
    tagline: "Image Editing & Compositing",
    description:
      "Professional photo editing, image manipulation, retouching and graphic design software.",
    color: "#31A8FF",
    bgColor: "#001E36",
    category: "design",
  },
  {
    name: "Illustrator",
    abbr: "Ai",
    tagline: "Vector Graphics & Illustration",
    description:
      "Create vector graphics, logos, icons, illustrations and scalable artwork professionally.",
    color: "#FF9A00",
    bgColor: "#330000",
    category: "design",
  },
  {
    name: "Premiere Pro",
    abbr: "Pr",
    tagline: "Professional Video Editing",
    description:
      "Advanced video editing software for films, YouTube content, reels and commercials.",
    color: "#9999FF",
    bgColor: "#00005B",
    category: "video",
  },
  {
    name: "After Effects",
    abbr: "Ae",
    tagline: "Motion Graphics & VFX",
    description:
      "Create motion graphics, visual effects, animations and cinematic video compositions.",
    color: "#9999FF",
    bgColor: "#00005B",
    category: "video",
  },
  {
    name: "Acrobat Pro",
    abbr: "Ac",
    tagline: "PDF Solutions",
    description:
      "Create, edit, convert, sign and manage PDF documents professionally.",
    color: "#FF0000",
    bgColor: "#3B0000",
    category: "document",
  },
  {
    name: "InDesign",
    abbr: "Id",
    tagline: "Layout & Publishing",
    description:
      "Design magazines, brochures, books, flyers and professional publishing layouts.",
    color: "#FF3366",
    bgColor: "#49021F",
    category: "design",
  },
  {
    name: "Lightroom",
    abbr: "Lr",
    tagline: "Photo Editing & Organization",
    description:
      "Edit, enhance and organize professional photography collections efficiently.",
    color: "#31A8FF",
    bgColor: "#001E36",
    category: "photo",
  },
  {
    name: "XD",
    abbr: "Xd",
    tagline: "UI/UX Design & Prototyping",
    description:
      "Design user interfaces, wireframes, prototypes and modern digital experiences.",
    color: "#FF61F6",
    bgColor: "#470137",
    category: "web",
  },
  {
    name: "Animate",
    abbr: "An",
    tagline: "Interactive Animations",
    description:
      "Create interactive animations, cartoons, web banners and multimedia content.",
    color: "#00C8FF",
    bgColor: "#001B25",
    category: "web",
  },
  {
    name: "Dreamweaver",
    abbr: "Dw",
    tagline: "Web Development",
    description:
      "Build, code and manage responsive websites and web applications.",
    color: "#35FA00",
    bgColor: "#072B00",
    category: "web",
  },
  {
    name: "Media Encoder",
    abbr: "Me",
    tagline: "Media Processing",
    description:
      "Export, convert, compress and process media files in multiple formats.",
    color: "#9999FF",
    bgColor: "#00005B",
    category: "video",
  },
  {
    name: "Bridge",
    abbr: "Br",
    tagline: "Asset Management",
    description:
      "Organize, preview, manage and access creative assets efficiently.",
    color: "#1473E6",
    bgColor: "#001B36",
    category: "document",
  },
  {
    name: "Character Animator",
    abbr: "Ch",
    tagline: "Live Animation",
    description:
      "Animate characters in real-time using facial tracking and voice synchronization.",
    color: "#9999FF",
    bgColor: "#00005B",
    category: "video",
  },
  {
    name: "Dimension",
    abbr: "Dn",
    tagline: "3D Design & Visualization",
    description:
      "Create realistic 3D product mockups, packaging designs and visualizations.",
    color: "#38C9FF",
    bgColor: "#003A55",
    category: "3d",
  },
  {
    name: "Fresco",
    abbr: "Fr",
    tagline: "Digital Drawing & Painting",
    description:
      "Digital drawing and painting app with realistic brushes and creative tools.",
    color: "#38C9FF",
    bgColor: "#003A55",
    category: "design",
  },
  {
    name: "Substance 3D",
    abbr: "S3",
    tagline: "3D Texturing & Modeling",
    description:
      "Create 3D assets with intuitive tools. Design, texture, and render 3D content for games, film, and AR/VR.",
    color: "#00D47B",
    bgColor: "#002915",
    category: "3d",
  },
  {
    name: "Adobe Audition",
    abbr: "Au",
    tagline: "Audio Recording & Editing",
    description:
      "Professional audio editing, sound design and podcast production software.",
    color: "#00E5FF",
    bgColor: "#00222B",
    category: "video",
  },
  {
    name: "Adobe Express",
    abbr: "Ex",
    tagline: "Quick Content Creation",
    description:
      "Quick content creation platform for social media, marketing and business visuals.",
    color: "#FF007B",
    bgColor: "#2D0014",
    category: "design",
  },
  {
    name: "Adobe Substance 3D Painter",
    abbr: "Pt",
    tagline: "3D Texture Painting",
    description:
      "Paint realistic textures and materials directly onto detailed 3D models.",
    color: "#00D47B",
    bgColor: "#002915",
    category: "3d",
  },
  {
    name: "Adobe Substance 3D Designer",
    abbr: "Ds",
    tagline: "Procedural Material Design",
    description:
      "Create procedural textures, materials and advanced 3D surface assets.",
    color: "#00D47B",
    bgColor: "#002915",
    category: "3d",
  },
  {
    name: "Adobe Substance 3D Sampler",
    abbr: "Sa",
    tagline: "AI Material Generator",
    description:
      "Generate realistic materials and textures from photos using AI.",
    color: "#00D47B",
    bgColor: "#002915",
    category: "3d",
  },
];

export const PRODUCT_CATEGORIES = [
  { key: "all", label: "All Applications" },
  { key: "design", label: "Design" },
  { key: "video", label: "Video & Motion" },
  { key: "photo", label: "Photography" },
  { key: "web", label: "Web & UX" },
  { key: "document", label: "Documents" },
  { key: "3d", label: "3D & AR" },
] as const;

// ---- Testimonials ----
export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah Chen",
    role: "Creative Director",
    company: "Studio Nine",
    content:
      "Zenovate Solutions made switching to Adobe Creative Cloud seamless. Instant activation, incredible support, and the most affordable plans we've found. Our entire team is now fully equipped.",
    rating: 5,
    avatar: "SC",
  },
  {
    name: "Marcus Rivera",
    role: "Freelance Filmmaker",
    company: "Independent",
    content:
      "Premiere Pro and After Effects through Zenovate have transformed my workflow. Setup was instant, support is responsive, and the pricing fits my budget perfectly. Highly recommend.",
    rating: 5,
    avatar: "MR",
  },
  {
    name: "Aisha Patel",
    role: "UX Designer",
    company: "DesignCraft Agency",
    content:
      "We outfitted our agency with the complete Adobe suite through Zenovate. The process was smooth, professional, and incredibly fast. Customer service is world-class.",
    rating: 5,
    avatar: "AP",
  },
  {
    name: "James O'Brien",
    role: "Marketing Manager",
    company: "Velocity Digital",
    content:
      "From Photoshop to InDesign, every tool works flawlessly. Zenovate's support team resolved our setup questions within minutes. The value is unmatched.",
    rating: 5,
    avatar: "JO",
  },
  {
    name: "Elena Kowalski",
    role: "Graphic Designer",
    company: "Freelance",
    content:
      "Best decision I made for my design career. Affordable access to every Adobe app I need, with genuine support that understands creative professionals.",
    rating: 5,
    avatar: "EK",
  },
  {
    name: "David Kim",
    role: "Video Producer",
    company: "Pixel Motion Studios",
    content:
      "Our studio runs on Adobe products from Zenovate. The team subscriptions are cost-effective, activation was instant, and the ongoing support is exceptional.",
    rating: 5,
    avatar: "DK",
  },
];

// ---- FAQ ----
export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What Adobe Creative Cloud applications are included?",
    answer:
      "Our subscriptions include access to the full Adobe Creative Cloud suite — Photoshop, Illustrator, Premiere Pro, After Effects, InDesign, Lightroom, XD, Acrobat Pro, and 20+ more professional creative applications. Every plan includes the latest updates and cloud storage.",
  },
  {
    question: "How quickly can I start using the software?",
    answer:
      "Activation is instant. Once your subscription is confirmed, you'll receive your access credentials within minutes. Download your preferred apps and start creating immediately — no waiting period.",
  },
  {
    question: "Are these legitimate Adobe subscriptions?",
    answer:
      "Absolutely. Zenovate Solutions provides fully verified Adobe Creative Cloud access. Every subscription comes with genuine activation, regular updates, cloud services, and full Adobe support compatibility.",
  },
  {
    question: "Do you offer team or business subscriptions?",
    answer:
      "Yes! We provide flexible team and enterprise solutions for businesses of all sizes. Team subscriptions include centralized management, shared libraries, and volume pricing. Contact us for a custom quote.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit and debit cards, PayPal, bank transfers, and select digital payment methods. All transactions are secured with enterprise-grade encryption.",
  },
  {
    question: "What if I need help with installation or setup?",
    answer:
      "Our dedicated support team is available 24/7 to assist with installation, setup, troubleshooting, and any questions. We provide step-by-step guidance to ensure you're up and running smoothly.",
  },
  {
    question: "Can I upgrade or change my subscription plan?",
    answer:
      "Yes, you can upgrade, downgrade, or modify your subscription at any time. Our team will help you transition seamlessly to the plan that best fits your evolving creative needs.",
  },
];

// ---- Trust Indicators ----
export interface TrustIndicator {
  icon: string;
  label: string;
}

export const TRUST_INDICATORS: TrustIndicator[] = [
  { icon: "shield-check", label: "Verified Access" },
  { icon: "lock", label: "Secure Delivery" },
  { icon: "users", label: "Creative Professionals" },
  { icon: "headphones", label: "Fast Support" },
  { icon: "zap", label: "Instant Activation" },
];

// ---- Stats ----
export interface Stat {
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
}

export const STATS: Stat[] = [
  { value: 5000, suffix: "+", label: "Active Users" },
  { value: 99, suffix: "%", label: "Customer Satisfaction" },
  { value: 24, suffix: "/7", label: "Support" },
];

// ---- Creative Ecosystem Steps ----
export interface EcosystemStep {
  title: string;
  description: string;
  icon: string;
  color: string;
}

export const ECOSYSTEM_STEPS: EcosystemStep[] = [
  {
    title: "Design",
    description:
      "Create stunning visuals with Photoshop, Illustrator, and InDesign. From logos to layouts, bring your vision to life.",
    icon: "palette",
    color: "#0A56FF",
  },
  {
    title: "Editing",
    description:
      "Edit video and audio with Premiere Pro and Audition. Professional-grade tools for content that captivates.",
    icon: "film",
    color: "#A855F7",
  },
  {
    title: "Publishing",
    description:
      "Publish across platforms with InDesign, Acrobat, and XD. Print, web, and interactive — all from one ecosystem.",
    icon: "globe",
    color: "#FF0000",
  },
  {
    title: "Collaboration",
    description:
      "Share creative assets, libraries, and feedback through Creative Cloud. Real-time collaboration, anywhere.",
    icon: "share-2",
    color: "#FF9966",
  },
  {
    title: "Delivery",
    description:
      "Export, render, and deliver in any format. Media Encoder and cloud services ensure seamless final output.",
    icon: "send",
    color: "#00D47B",
  },
];

// ---- About Section Features ----
export interface AboutFeature {
  title: string;
  icon: string;
  description: string;
}

export const ABOUT_FEATURES: AboutFeature[] = [
  {
    title: "Creative Applications",
    icon: "brush",
    description: "Full suite of industry-standard creative tools",
  },
  {
    title: "Design Tools",
    icon: "pen-tool",
    description: "Professional vector and raster design software",
  },
  {
    title: "Video Production",
    icon: "video",
    description: "Cinema-grade editing and motion graphics",
  },
  {
    title: "Document Management",
    icon: "file-text",
    description: "PDF creation, editing, and collaboration",
  },
  {
    title: "Cloud Workflow",
    icon: "cloud",
    description: "Sync, share, and collaborate from anywhere",
  },
  {
    title: "Business Solutions",
    icon: "building",
    description: "Enterprise-ready team and license management",
  },
];

// ---- Why Choose Advantages ----
export interface Advantage {
  title: string;
  description: string;
  icon: string;
  gradient: string;
}

export const ADVANTAGES: Advantage[] = [
  {
    title: "Affordable Solutions",
    description:
      "Access the complete Adobe Creative Cloud suite at competitive prices designed for individuals, teams, and enterprises.",
    icon: "tag",
    gradient: "linear-gradient(135deg, #0A56FF, #0033CC)",
  },
  {
    title: "Professional Support",
    description:
      "Our dedicated team of creative technology experts provides 24/7 assistance for installation, setup, and troubleshooting.",
    icon: "headphones",
    gradient: "linear-gradient(135deg, #A855F7, #7C3AED)",
  },
  {
    title: "Fast Delivery",
    description:
      "Instant activation and setup. Get your Adobe Creative Cloud access within minutes of subscription confirmation.",
    icon: "rocket",
    gradient: "linear-gradient(135deg, #FF0000, #CC0000)",
  },
  {
    title: "Trusted Experience",
    description:
      "Join 5,000+ creative professionals who trust Zenovate Solutions for their Adobe Creative Cloud subscriptions.",
    icon: "award",
    gradient: "linear-gradient(135deg, #FF9966, #FF6B35)",
  },
];

// ---- Navigation ----
export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Software", href: "#software" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

// ---- Social Links ----
export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/zenovatesolutions", icon: "instagram" },
  { label: "Twitter", href: "https://twitter.com/zenovate", icon: "twitter" },
  { label: "LinkedIn", href: "https://linkedin.com/company/zenovate", icon: "linkedin" },
  { label: "Facebook", href: "https://facebook.com/zenovatesolutions", icon: "facebook" },
];

// ---- Footer Links ----
export const FOOTER_SECTIONS = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#about" },
      { label: "Why Choose Us", href: "#why-choose" },
      { label: "Reviews", href: "#testimonials" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Refund Policy", href: "/refund-policy" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Software",
    links: [
      { label: "Photoshop", href: "#software" },
      { label: "Illustrator", href: "#software" },
      { label: "Premiere Pro", href: "#software" },
      { label: "After Effects", href: "#software" },
      { label: "All Applications", href: "#software" },
    ],
  },
];

// ==========================================
// RESTORED OLD AGENCY CONSTANTS FOR OTHER PAGES
// ==========================================

import {
  Palette,
  Film,
  Code2,
  Globe,
  Video,
  Megaphone,
  Target,
  Sparkles,
  Shield,
  Lightbulb,
  Handshake,
  Zap,
  BarChart3,
  Layers,
} from "lucide-react";

export interface Feature {
  title: string;
  description: string;
  icon: any;
}

export const features: Feature[] = [
  {
    title: "Premium Quality",
    description: "We deliver work that rivals top-tier global agencies. Every project gets our A-game — pixel-perfect designs, clean code, and meticulous attention to detail.",
    icon: Shield,
  },
  {
    title: "Lightning Fast",
    description: "Speed without sacrifice. We work efficiently, using agile methodologies and modern tools to deliver your project on time and within budget.",
    icon: Zap,
  },
  {
    title: "Strategic Thinkers",
    description: "We don't just build — we advise. We align our design and development decisions with your business strategy to ensure a strong ROI.",
    icon: BarChart3,
  },
  {
    title: "Full-Stack Agency",
    description: "From brand strategy and UI/UX design to custom software development and performance marketing, we handle everything under one roof.",
    icon: Layers,
  }
];


export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: any;
  deliverables: string[];
}

export const services: Service[] = [
  {
    id: "graphic-design",
    title: "Graphic Design",
    shortDescription: "Visual identities that captivate and convert.",
    description:
      "We craft stunning visual identities that capture your brand's essence and leave a lasting impression. From logos to complete brand systems, our designs speak volumes.",
    icon: Palette,
    deliverables: [
      "Logo Design & Brand Identity",
      "Social Media Graphics & Templates",
      "Print Materials (Business Cards, Brochures)",
      "Presentation Design",
      "Packaging & Merchandise Design",
    ],
  },
  {
    id: "video-editing",
    title: "Video Editing",
    shortDescription: "Cinematic content that tells your story.",
    description:
      "Transform raw footage into polished, engaging content that captures attention and drives action. We specialize in everything from social reels to full-scale brand films.",
    icon: Film,
    deliverables: [
      "Content Editing & Post-Production",
      "Motion Graphics & Animations",
      "Reels, Shorts & Social Content",
      "Promotional & Commercial Videos",
      "Color Grading & Sound Design",
    ],
  },
  {
    id: "software-development",
    title: "Software Development",
    shortDescription: "Custom solutions built for scale.",
    description:
      "We build robust, scalable software solutions tailored to your unique business needs. From mobile apps to enterprise platforms, we turn complex ideas into elegant products.",
    icon: Code2,
    deliverables: [
      "Custom Software Solutions",
      "Mobile App Development (iOS & Android)",
      "SaaS Platform Development",
      "API Development & Integration",
      "Database Architecture & Optimization",
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    shortDescription: "Websites that work as hard as you do.",
    description:
      "We create fast, beautiful, and conversion-optimized websites that represent your brand at its best. Built with modern tech for performance and scalability.",
    icon: Globe,
    deliverables: [
      "Landing Pages & Microsites",
      "E-commerce Stores (Shopify, Custom)",
      "Web Applications",
      "CMS Websites (WordPress, Headless)",
      "Performance Optimization & SEO",
    ],
  },
  {
    id: "ugc-ads",
    title: "UGC Ads",
    shortDescription: "Authentic content that performs.",
    description:
      "We produce high-converting user-generated content that feels authentic and drives results. From creator sourcing to script writing, we handle the entire UGC pipeline.",
    icon: Video,
    deliverables: [
      "Creator Sourcing & Management",
      "Script Writing & Storyboarding",
      "Ad Production & Editing",
      "Performance Content Strategy",
      "A/B Testing & Creative Iteration",
    ],
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    shortDescription: "Data-driven strategies that grow brands.",
    description:
      "We develop comprehensive digital marketing strategies that put your brand in front of the right audience. Our data-driven approach ensures every campaign delivers measurable results.",
    icon: Megaphone,
    deliverables: [
      "SEO & Search Engine Marketing",
      "Social Media Management",
      "Content Strategy & Copywriting",
      "Email Marketing Campaigns",
      "Analytics & Performance Reporting",
    ],
  },
  {
    id: "meta-ads",
    title: "Meta Ads",
    shortDescription: "Facebook & Instagram campaigns that convert.",
    description:
      "We create and manage high-performing Meta advertising campaigns that reach your ideal customers. Our expertise in audience targeting and creative optimization maximizes your ROAS.",
    icon: Target,
    deliverables: [
      "Facebook & Instagram Ad Campaigns",
      "Audience Research & Targeting",
      "Ad Creative Design & Copywriting",
      "A/B Testing & Optimization",
      "ROAS Tracking & Reporting",
    ],
  },
];

export interface OldStat {
  value: number;
  suffix: string;
  label: string;
}

export const stats: OldStat[] = [
  { value: 150, suffix: "+", label: "Projects Delivered" },
  { value: 80, suffix: "+", label: "Happy Clients" },
  { value: 5, suffix: "+", label: "Years Experience" },
  { value: 12, suffix: "", label: "Team Members" },
];

export interface Value {
  title: string;
  description: string;
  icon: any;
}

export const values: Value[] = [
  {
    title: "Creativity",
    description:
      "We push boundaries and think beyond the conventional to deliver designs and solutions that truly stand out.",
    icon: Sparkles,
  },
  {
    title: "Quality",
    description:
      "Every pixel, every line of code is crafted with meticulous attention to detail. We never compromise on excellence.",
    icon: Shield,
  },
  {
    title: "Innovation",
    description:
      "We stay ahead of trends, leveraging cutting-edge technology and fresh ideas to keep our clients at the forefront.",
    icon: Lightbulb,
  },
  {
    title: "Partnership",
    description:
      "We don't just work for you — we work with you. Your success is our success, and we're in it for the long haul.",
    icon: Handshake,
  },
];

export const teamMembers = [
  { name: "Alex Mercer", role: "Founder & CEO", initial: "AM" },
  { name: "Elena Rostova", role: "Creative Director", initial: "ER" },
  { name: "Devon Lane", role: "Lead Developer", initial: "DL" },
  { name: "Sarah Chen", role: "UI/UX Designer", initial: "SC" },
];

export const contactInfo = {
  email: "info@zenovate.solutions",
  phone: "+91 98765 43210",
  location: "Bangalore, Karnataka, India",
};

export const socialLinks = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Twitter", href: "https://twitter.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
];

export const testimonials = [
  {
    quote: "Zenovate Solutions delivered our project on time and exceeded our expectations.",
    name: "Sarah Chen",
    role: "Creative Director",
    company: "Studio Nine",
  },
  {
    quote: "The team's attention to detail and design quality is world-class.",
    name: "Marcus Rivera",
    role: "Freelance Filmmaker",
    company: "Independent",
  }
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const processSteps = [
  { number: "01", title: "Discovery", description: "We dive deep into your project requirements, target audience, and business objectives." },
  { number: "02", title: "Design & Prototype", description: "We create interactive wireframes and premium visual designs to align on the vision." },
  { number: "03", title: "Development & QA", description: "Our engineering team builds clean, scalable code and runs thorough testing." },
  { number: "04", title: "Deployment & Growth", description: "We launch your product seamlessly and provide optimization strategies for scaling." }
];
