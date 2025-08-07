import { SidebarNavItem, SiteConfig } from "types";
import { env } from "@/env.mjs";

const site_url = env.NEXT_PUBLIC_APP_URL;

export const siteConfig: SiteConfig = {
  name: "Code Commando",
  description:
    "Transform into a coding expert with our intensive 30-day bootcamp. Master modern web development, build real-world projects, and join our elite network of alumni. Your journey to becoming a Code Commando starts here!",
  url: site_url,
  ogImage: `${site_url}/_static/og.jpg`,
  email: "hello@codecommando.dev",
  phone: "+1 (555) 123-4567",
  address: "123 Code Street, Tech City, TC 10101",
  links: {
    twitter: "https://twitter.com/codecommando",
    github: "https://github.com/codecommando/bootcamp",
    linkedin: "https://linkedin.com/company/codecommando",
    youtube: "https://youtube.com/codecommando",
    facebook: "https://facebook.com/codecommando",
    instagram: "https://instagram.com/codecommando"
  },
  mailSupport: "support@codecommando.dev",
};

export const footerLinks: SidebarNavItem[] = [
  {
    title: "Company",
    items: [
      { title: "About", href: "#" },
      { title: "Enterprise", href: "#" },
      { title: "Terms", href: "/terms" },
      { title: "Privacy", href: "/privacy" },
    ],
  },
  {
    title: "Product",
    items: [
      { title: "Security", href: "#" },
      { title: "Customization", href: "#" },
      { title: "Customers", href: "#" },
      { title: "Changelog", href: "#" },
    ],
  },
  {
    title: "Docs",
    items: [
      { title: "Introduction", href: "#" },
      { title: "Installation", href: "#" },
      { title: "Components", href: "#" },
      { title: "Code Blocks", href: "#" },
    ],
  },
];
