// ============================================================================
// Site Configuration
// ============================================================================

export interface SiteConfig {
  title: string;
  description: string;
  language?: string;
}

export const siteConfig: SiteConfig = {
  title: "Axtrelis - Premium Digital Media Assets",
  description: "Axtrelis is a digital media holding company specializing in high-value content properties and proprietary software solutions.",
  language: "en",
};

// ============================================================================
// Navigation Configuration
// ============================================================================

export interface NavItem {
  label: string;
  href: string;
}

export interface NavigationConfig {
  logo: string;
  items: NavItem[];
}

export const navigationConfig: NavigationConfig = {
  logo: "AXTRELIS",
  items: [
    { label: "Portfolio", href: "#works" },
    { label: "Network", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],
};

// ============================================================================
// Hero Section Configuration
// ============================================================================

export interface HeroConfig {
  title: string;
  subtitle: string;
  backgroundImage: string;
  servicesLabel: string;
  copyright: string;
}

export const heroConfig: HeroConfig = {
  title: "AXTRELIS",
  subtitle: "Premium Digital Media. Proprietary Algorithms. Global Reach.",
  backgroundImage: "/hero-bg.jpg",
  servicesLabel: "Media | Technology | Scale",
  copyright: "© 2026 Axtrelis LLC",
};

// ============================================================================
// About Section Configuration
// ============================================================================

export interface AboutConfig {
  titleLine1: string;
  titleLine2: string;
  description: string;
  image1: string;
  image1Alt: string;
  image2: string;
  image2Alt: string;
  authorImage: string;
  authorName: string;
  authorBio: string;
}

export const aboutConfig: AboutConfig = {
  titleLine1: "Global Content Pipeline",
  titleLine2: "for the digital age.",
  description: "Axtrelis LLC is a decentralized media organization operated by a specialized team across multiple countries. We focus on building automated pipelines to produce high-quality educational content, ranging from deep-dive software tutorials to hardware comparisons.",
  image1: "/about-1.jpg",
  image1Alt: "Content Studio",
  image2: "/about-2.jpg",
  image2Alt: "Global Team",
  authorImage: "/team.jpg",
  authorName: "International Team",
  authorBio: "A diverse group of creators and engineers leveraging YouTube automation to scale knowledge distribution.",
};

// ============================================================================
// Works Section Configuration - Our Projects
// ============================================================================

export interface WorkItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface WorksConfig {
  title: string;
  subtitle: string;
  projects: WorkItem[];
}

export const worksConfig: WorksConfig = {
  title: "Strategic Assets",
  subtitle: "Our portfolio of proprietary software and media properties.",
  projects: [
    {
      id: 1,
      title: "V-Pipeline Core",
      category: "Infrastructure",
      image: "/project-pipeline.jpg"
    },
    {
      id: 2,
      title: "Content Optimization Engine",
      category: "SaaS Product",
      image: "/project-title.jpg"
    },
    {
      id: 3,
      title: "Protocol 11",
      category: "Consumer App",
      image: "/project-protocol.jpg"
    },
    {
      id: 4,
      title: "QC Automation",
      category: "Internal Tool",
      image: "/project-ups.jpg"
    },
  ],
};

// ============================================================================
// Services Section Configuration - What We Do
// ============================================================================

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface ServicesConfig {
  title: string;
  subtitle: string;
  services: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  title: "Core Operations",
  subtitle: "Synergizing media production with software engineering.",
  services: [
    {
      id: "01",
      title: "Tutorials & Guides",
      description: "Producing comprehensive customer guides and step-by-step tutorials for software, web-based tools, and operating systems. We verify every step.",
      image: "/service-youtube.jpg",
    },
    {
      id: "02",
      title: "Product Comparisons",
      description: "In-depth analysis and comparisons of physical hardware and digital products to help consumers make informed decisions.",
      image: "/service-video.jpg",
    },
    {
      id: "03",
      title: "YouTube Automation",
      description: "Building scalable content pipelines that leverage data to identify high-value topics and automate the production of high-quality video assets.",
      image: "/service-software.jpg",
    },
    {
      id: "04",
      title: "Global Operations",
      description: "A borderless, remote-first team structure allowing us to source the best talent and cover multiple languages and markets.",
      image: "/service-innovation.jpg",
    },
  ],
};

// ============================================================================
// Testimonials (Reframed as Network Reach)
// ============================================================================

export interface TestimonialItem {
  id: number;
  name: string;
  title: string;
  quote: string;
  image: string;
}

export interface TestimonialsConfig {
  title: string;
  testimonials: TestimonialItem[];
}

export const testimonialsConfig: TestimonialsConfig = {
  title: "Network Properties",
  testimonials: [
    {
      id: 1,
      name: "Gary Guides",
      title: "Software Education",
      quote: "A leading destination for software tutorials, helping professionals master complex tools. 500k+ monthly views.",
      image: "/channel-gary.jpg",
    },
    {
      id: 2,
      name: "Peter Tech",
      title: "Consumer Electronics",
      quote: "Authoritative reviews and comparisons for the mobile technology market. Driving significant affiliate revenue.",
      image: "/channel-peter.jpg",
    },
    {
      id: 3,
      name: "Simply Step",
      title: "How-To Search",
      quote: "Targeting high-volume search queries with precise, step-by-step video guides. Optimized for SEO dominance.",
      image: "/channel-simply.jpg",
    },
  ],
};

// ============================================================================
// FAQ Section - Reframed for Partners/Investors
// ============================================================================

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQConfig {
  title: string;
  faqs: FAQItem[];
}

export const faqConfig: FAQConfig = {
  title: "Corporate Info",
  faqs: [
    {
      question: "What is the business model?",
      answer: "Axtrelis LLC operates a diversified digital media portfolio. Revenue is generated through programmatic advertising, strategic affiliate partnerships, and direct-to-consumer software sales.",
    },
    {
      question: "Are you open to investment?",
      answer: "We are currently a privately held organization funded by retained earnings. We are not actively seeking external capital at this time.",
    },
    {
      question: "Do you offer white-label services?",
      answer: "Our technology stack is primarily proprietary. However, we occasionally partner with select enterprises for strategic media initiatives.",
    },
  ],
};


// ============================================================================
// Pricing Section - Hidden/Placeholder
// ============================================================================

export interface PricingPlan {
  id: number;
  name: string;
  price: number;
  unit: string;
  featured: boolean;
  features: string[];
}

export interface PricingConfig {
  title: string;
  subtitle: string;
  ctaButtonText: string;
  plans: PricingPlan[];
}

export const pricingConfig: PricingConfig = {
  title: "",
  subtitle: "",
  ctaButtonText: "",
  plans: [],
};

// ============================================================================
// Blog Section - Hidden/Placeholder
// ============================================================================

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  image: string;
  category: string;
}

export interface BlogConfig {
  title: string;
  subtitle: string;
  allPostsLabel: string;
  readMoreLabel: string;
  readTimePrefix: string;
  posts: BlogPost[];
}

export const blogConfig: BlogConfig = {
  title: "",
  subtitle: "",
  allPostsLabel: "",
  readMoreLabel: "",
  readTimePrefix: "",
  posts: [],
};

// ============================================================================
// Contact Section
// ============================================================================

export interface ContactFormOption {
  value: string;
  label: string;
}

export interface ContactConfig {
  title: string;
  subtitle: string;
  nameLabel: string;
  emailLabel: string;
  projectTypeLabel: string;
  projectTypePlaceholder: string;
  projectTypeOptions: ContactFormOption[];
  messageLabel: string;
  submitButtonText: string;
  image: string;
}

export const contactConfig: ContactConfig = {
  title: "Get In Touch",
  subtitle: "Want to learn more about our process or pipeline? Message us directly.",
  nameLabel: "Name",
  emailLabel: "Business Email",
  projectTypeLabel: "Subject",
  projectTypePlaceholder: "Select Inquiry Type...",
  projectTypeOptions: [
    { value: "partnership", label: "Strategic Partnership" },
    { value: "media", label: "Media Inquiry" },
    { value: "legal", label: "Legal / Compliance" },
  ],
  messageLabel: "Message",
  submitButtonText: "Send Email",
  image: "/contact.jpg",
};

// ============================================================================
// Footer Configuration
// ============================================================================

export interface FooterLink {
  label: string;
  href: string;
  icon?: string;
}

export interface FooterConfig {
  marqueeText: string;
  marqueeHighlightChars: string[];
  navLinks1: FooterLink[];
  navLinks2: FooterLink[];
  ctaText: string;
  ctaHref: string;
  copyright: string;
  tagline: string;
}

export const footerConfig: FooterConfig = {
  marqueeText: "MEDIA TECHNOLOGY SCALE GROWTH",
  marqueeHighlightChars: ["M", "T", "S", "G"],
  navLinks1: [
    { label: "Portfolio", href: "#works" },
    { label: "Network", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  navLinks2: [
    { label: "Verification", href: "#impressum" },
    { label: "Legal", href: "#impressum" },
    { label: "Privacy", href: "#" },
  ],
  ctaText: "Partner With Us",
  ctaHref: "#contact",
  copyright: "© 2026 Axtrelis LLC. All rights reserved.",
  tagline: "Building the future of digital media.",
};

