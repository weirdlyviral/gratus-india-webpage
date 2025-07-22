import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { SiteSettings } from "@/types";

const footerLinks = {
  company: [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/careers", label: "Careers" },
  ],
  products: [
    { href: "/products", label: "All Products" },
    { href: "/where-to-buy", label: "Where to Buy" },
    { href: "/support", label: "Support" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
    { href: "/returns", label: "Returns" },
  ],
};

interface FooterProps {
  siteSettings?: SiteSettings;
}

export default function Footer({ siteSettings }: FooterProps) {
  return (
    <footer className="border-t bg-muted/50">
      <div className="container px-4 py-12 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-2xl font-bold text-transparent">
                {siteSettings?.siteTitle || "Gratus India"}
              </div>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              {siteSettings?.footerText || "Trusted household appliances brand from Dubai, now serving Indian families with 15 years of proven quality and reliability."}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Products</h3>
            <ul className="space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {siteSettings?.siteTitle || "Gratus India"}. All rights reserved.
          </p>
          <div className="flex space-x-4">
            {siteSettings?.contactInfo && (
              <Link
                href={`mailto:${siteSettings.contactInfo}`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {siteSettings.contactInfo}
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}