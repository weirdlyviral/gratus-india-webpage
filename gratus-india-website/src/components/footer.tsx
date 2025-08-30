import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { SiteSettings } from "@/types";
import Image from "next/image";
import { urlFor } from "@/lib/sanity";

const footerLinks = {
  company: [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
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
    <footer className="border-t bg-gray-100">
      <div className="container px-4 py-8 mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="space-y-3">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-2xl font-bold text-transparent">
                 {siteSettings?.logo ? (
                                    <Image
                                      src={urlFor(siteSettings.logo).fit('max').width(280).url()}
                                      alt={siteSettings.logo.alt || siteSettings.siteTitle || "Gratus India"}
                                      width={140}
                                      height={56}
                                      sizes="140px"
                                      quality={85}
                                      className="max-h-14 w-auto object-contain"
                                    />
                                  ) : (
                                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
                                      {siteSettings?.siteTitle || "Gratus India"}
                                    </div>
                                  )}
              </div>
            </Link>
            <p className="text-sm text-gray-700 max-w-xs sm:max-w-sm">
              {siteSettings?.footerText || "Trusted household appliances brand from Dubai, now serving Indian families with 15 years of proven quality and reliability."}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Company</h3>
            <ul className="space-y-1">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-700 hover:text-blue-600 transition-colors relative inline-block group py-1"
                  >
                    {link.label}
                    <span className="absolute left-0 bottom-0 w-full h-px bg-current transform scale-x-0 origin-right group-hover:origin-left transition-transform duration-500 ease-out group-hover:scale-x-100"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Products</h3>
            <ul className="space-y-1">
              {footerLinks.products.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-700 hover:text-blue-600 transition-colors relative inline-block group py-1"
                  >
                    {link.label}
                    <span className="absolute left-0 bottom-0 w-full h-px bg-current transform scale-x-0 origin-right group-hover:origin-left transition-transform duration-500 ease-out group-hover:scale-x-100"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Legal</h3>
            <ul className="space-y-1">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-700 hover:text-blue-600 transition-colors relative inline-block group py-1"
                  >
                    {link.label}
                    <span className="absolute left-0 bottom-0 w-full h-px bg-current transform scale-x-0 origin-right group-hover:origin-left transition-transform duration-500 ease-out group-hover:scale-x-100"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-6" />

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
          <p className="text-sm text-gray-700">
            © {new Date().getFullYear()} {siteSettings?.siteTitle || "Gratus India"}. All rights reserved.
          </p>
          <div className="flex space-x-4">
            {siteSettings?.contactInfo && (
              <Link
                href={`mailto:${siteSettings.contactInfo}`}
                className="text-sm text-gray-500 hover:text-gray-700 transition-colors relative inline-block group py-1"
              >
                {siteSettings.contactInfo}
                <span className="absolute left-0 bottom-0 w-full h-px bg-current transform scale-x-0 origin-right group-hover:origin-left transition-transform duration-500 ease-out group-hover:scale-x-100"></span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}