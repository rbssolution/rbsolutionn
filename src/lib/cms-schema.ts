/**
 * WE WORK INDIA ENTERPRISES - CMS SCHEMA
 * 
 * This file defines the data structures for the content management system.
 * Use these types to configure your Headless CMS (Sanity, Contentful, Strapi, etc.)
 */

export interface SEOMetadata {
    title: string;
    description: string;
    ogImage: string; // URL
    keywords: string[];
}

export interface HeroSection {
    headline: string;
    subheadline: string;
    primaryCTA: {
        label: string;
        link: string;
    };
    keyStats: {
        label: string;
        value: string;
        icon: string; // Icon name e.g. "Zap", "Users"
    }[];
}

export interface ServiceItem {
    title: string;
    description: string;
    icon: string;
    stats: string[];
    isHighlighted?: boolean;
}

export interface ServicesSection {
    heading: string;
    subheading: string;
    services: ServiceItem[];
}

export interface AboutSection {
    heading: string;
    subheading: string;
    content: string; // Rich Text
    bulletPoints: string[];
    globalStats: {
        label: string;
        value: string;
    }[];
}

export interface FAQItem {
    question: string;
    answer: string; // Rich Text or String
}

export interface FAQSection {
    heading: string;
    subheading: string;
    faqs: FAQItem[];
    partnerLogos: {
        name: string;
        logoUrl: string;
    }[];
}

export interface GlobalConfig {
    siteName: string;
    footerLinks: {
        label: string;
        link: string;
    }[];
    socialLinks: {
        platform: "Twitter" | "LinkedIn" | "Instagram";
        url: string;
    }[];
}
