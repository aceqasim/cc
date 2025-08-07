import Link from "next/link";
import { Icons } from "@/components/shared/icons";
import { siteConfig } from "@/config/site";
import { marketingConfig } from "@/config/marketing";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-t bg-background/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Branding and description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Icons.logo className="h-8 w-8" />
              <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-xl font-bold tracking-tight text-transparent">
                {siteConfig.name}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Transforming beginners into professional developers through intensive, hands-on training and real-world projects.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Icons.twitter, href: siteConfig.links.twitter, label: 'Twitter' },
                { icon: Icons.github, href: siteConfig.links.github, label: 'GitHub' },
                { icon: Icons.linkedin, href: siteConfig.links.linkedin || '#', label: 'LinkedIn' },
                { icon: Icons.youtube, href: siteConfig.links.youtube || '#', label: 'YouTube' },
              ].filter(item => item.href !== '#').map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="sr-only">{item.label}</span>
                  <item.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {marketingConfig.mainNav.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold">Contact Us</h3>
            <ul className="mt-4 space-y-2">
              <li className="flex items-start">
                <Icons.mail className="mr-2 mt-0.5 h-4 w-4 text-muted-foreground" />
                <a 
                  href={`mailto:${siteConfig.email}`} 
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start">
                <Icons.phone className="mr-2 mt-0.5 h-4 w-4 text-muted-foreground" />
                <a 
                  href={`tel:${siteConfig.phone.replace(/\D/g, '')}`} 
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-start">
                <Icons.mapPin className="mr-2 mt-0.5 h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {siteConfig.address}
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold">Stay Updated</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Subscribe to our newsletter for the latest updates and course information.
            </p>
            <form className="mt-4 flex">
              <input
                type="email"
                placeholder="Your email"
                className="w-full rounded-l-md border border-r-0 border-input bg-transparent px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                required
              />
              <button
                type="submit"
                className="rounded-r-md bg-gradient-to-r from-primary to-primary/90 px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:from-primary/90 hover:to-primary"
              >
                <Icons.send className="h-4 w-4" />
                <span className="sr-only">Subscribe</span>
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              &copy; {currentYear} {siteConfig.name}. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground">
                Terms of Service
              </Link>
              <Link href="/refund" className="text-sm text-muted-foreground hover:text-foreground">
                Refund Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
