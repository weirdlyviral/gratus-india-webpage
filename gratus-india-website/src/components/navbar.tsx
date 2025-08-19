"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { SiteSettings } from "@/types";
import { urlFor } from "@/lib/sanity";
import { productCategories } from "@/lib/categories";

const homeLink = { href: "/", label: "Home" };
const navLinks = [
  { href: "/where-to-buy", label: "Where to Buy" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const dealerLink = { href: "/dealers", label: "Become a Dealer" };

interface NavbarProps {
  siteSettings?: SiteSettings;
}

export default function Navbar({ siteSettings }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [showProductsDropdown, setShowProductsDropdown] = useState(false);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const navRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<{ [key: string]: HTMLAnchorElement | null }>({});
  const productsDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hoveredItem && linkRefs.current[hoveredItem] && navRef.current) {
      const link = linkRefs.current[hoveredItem];
      const nav = navRef.current;
      const linkRect = link.getBoundingClientRect();
      const navRect = nav.getBoundingClientRect();
      
      setPillStyle({
        left: linkRect.left - navRect.left,
        width: linkRect.width,
        opacity: 1,
      });
    } else {
      setPillStyle(prev => ({ ...prev, opacity: 0 }));
    }
  }, [hoveredItem]);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      {/* Desktop Layout */}
      <div className="hidden md:flex container min-h-16 py-3 items-center px-4 mx-auto">
        {/* Logo - Left */}
        <div className="flex-shrink-0">
          <Link href="/" className="flex items-center space-x-2 py-2">
            {siteSettings?.logo ? (
              <Image
                src={urlFor(siteSettings.logo).fit('max').width(280).url()}
                alt={siteSettings.logo.alt || siteSettings.siteTitle || "Gratus India"}
                width={140}
                height={56}
                sizes="140px"
                quality={85}
                className="max-h-14 w-auto object-contain"
                priority
              />
            ) : (
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-2xl font-bold text-transparent">
                {siteSettings?.siteTitle || "Gratus India"}
              </div>
            )}
          </Link>
        </div>

        {/* Centered Navigation */}
        <div className="flex-1 flex justify-center">
          <nav 
            ref={navRef}
            className="flex items-center space-x-8 relative"
            onMouseLeave={() => {
              setHoveredItem(null);
              setShowProductsDropdown(false);
            }}
          >
            {/* Animated pill background */}
            <div
              className="absolute h-8 bg-gray-100 rounded-full transition-all duration-300 ease-out pointer-events-none"
              style={{
                left: `${pillStyle.left}px`,
                width: `${pillStyle.width}px`,
                opacity: pillStyle.opacity,
                top: '50%',
                transform: 'translateY(-50%)',
              }}
            />
            
            {/* Home Link */}
            <Link
              key={homeLink.href}
              ref={(el) => { linkRefs.current[homeLink.href] = el; }}
              href={homeLink.href}
              className="text-sm font-medium transition-colors relative z-10 px-3 py-2 hover:text-primary flex items-center"
              onMouseEnter={() => setHoveredItem(homeLink.href)}
            >
              {homeLink.label}
            </Link>

            {/* Products Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => {
                setShowProductsDropdown(true);
                setHoveredItem('/products');
              }}
              onMouseLeave={() => {
                setShowProductsDropdown(false);
                setHoveredItem(null);
              }}
            >
              <div
                ref={(el) => { linkRefs.current['/products'] = el as any; }}
                className="text-sm font-medium transition-colors relative z-10 px-3 py-2 hover:text-primary flex items-center cursor-pointer"
              >
                Products <ChevronDown className="ml-1 h-3 w-3" />
              </div>

              {/* Dropdown Menu */}
              {showProductsDropdown && (
                <div 
                  ref={productsDropdownRef}
                  className="absolute top-full left-1/2 transform -translate-x-1/2 mt-0 w-72 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
                >
                  {/* Category Links */}
                  {Object.entries(productCategories).map(([key, category]) => (
                    <div key={key} className="relative">
                      {category.available ? (
                        <Link
                          href={category.href}
                          className="block px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors font-medium"
                        >
                          {category.label}
                        </Link>
                      ) : (
                        <div 
                          className="block px-4 py-3 text-sm cursor-not-allowed opacity-60"
                          title={category.comingSoonText}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-gray-500">{category.label}</span>
                            <span className="text-xs bg-red-500 text-white px-2 py-1 rounded-full whitespace-nowrap ml-2">
                              Coming Soon
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Remaining Navigation Links */}
            {navLinks.map((link) => (
              <Link
                key={link.href}
                ref={(el) => { linkRefs.current[link.href] = el; }}
                href={link.href}
                className="text-sm font-medium transition-colors relative z-10 px-3 py-2 hover:text-primary flex items-center"
                onMouseEnter={() => setHoveredItem(link.href)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Dealer CTA - Right */}
        <div className="flex-shrink-0">
          <Button asChild className="bg-gradient-to-r from-lime-200 to-blue-400 hover:from-lime-300 hover:to-blue-500 text-black shadow-md hover:shadow-lg transition-all duration-200">
            <Link href={dealerLink.href}>
              {dealerLink.label}
            </Link>
          </Button>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="flex md:hidden min-h-16 py-3 items-center px-4">
        {/* Hamburger Menu - Left */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button 
              variant="ghost" 
              size="sm" 
              className="min-h-11 min-w-11 p-3"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              aria-label="Toggle navigation menu"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent 
            side="left" 
            className="w-[320px] sm:w-[400px] bg-white border-r border-gray-200"
            id="mobile-navigation"
            onOpenAutoFocus={(e) => e.preventDefault()}
          >
            <div className="flex flex-col h-full">
              {/* Header Section */}
              <div className="flex items-center justify-center py-6 border-b border-gray-200">
                <Link
                  href="/"
                  className="flex items-center"
                  onClick={() => setIsOpen(false)}
                >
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
                </Link>
              </div>

              {/* Navigation Section */}
              <nav className="flex-1 px-6 py-8">
                {/* Prominent Dealer CTA */}
                <div className="mb-6">
                  <Button asChild className="w-full bg-gradient-to-r from-lime-200 to-blue-400 hover:from-lime-300 hover:to-blue-500 text-black shadow-md hover:shadow-lg transition-all duration-200 text-lg font-semibold">
                    <Link href={dealerLink.href} onClick={() => setIsOpen(false)}>
                      🤝 {dealerLink.label}
                    </Link>
                  </Button>
                </div>
                
                {/* Regular Navigation Links */}
                <div className="space-y-2">
                  {/* Home Link */}
                  <Link
                    key={homeLink.href}
                    href={homeLink.href}
                    className="block px-4 py-3 text-lg font-medium text-gray-900 rounded-lg transition-all duration-200 hover:bg-blue-50 hover:text-blue-600 hover:pl-6"
                    onClick={() => setIsOpen(false)}
                  >
                    {homeLink.label}
                  </Link>
                  
                  {/* Products Section */}
                  <div className="pt-2 border-t border-gray-200">
                    <div className="px-4 py-2 text-sm font-semibold text-gray-500 uppercase tracking-wider">
                      Products
                    </div>
                    
                    {/* Category Links */}
                    {Object.entries(productCategories).map(([key, category]) => (
                      <div key={key}>
                        {category.available ? (
                          <Link
                            href={category.href}
                            className="block px-4 py-3 text-lg font-medium text-gray-900 rounded-lg transition-all duration-200 hover:bg-blue-50 hover:text-blue-600 hover:pl-6"
                            onClick={() => setIsOpen(false)}
                          >
                            {category.label}
                          </Link>
                        ) : (
                          <div 
                            className="block px-4 py-3 text-lg font-medium cursor-not-allowed opacity-60"
                            title={category.comingSoonText}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-gray-500">{category.label}</span>
                              <span className="text-xs bg-red-500 text-white px-2 py-1 rounded-full whitespace-nowrap ml-2">
                                Coming Soon
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  {/* Remaining Navigation Links */}
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-4 py-3 text-lg font-medium text-gray-900 rounded-lg transition-all duration-200 hover:bg-blue-50 hover:text-blue-600 hover:pl-6"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </nav>

              {/* Footer Section */}
              <div className="px-6 py-6 border-t border-gray-200 bg-gray-100">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-3">
                    Premium Household Appliances
                  </p>
                  <div className="flex items-center justify-center space-x-4 text-xs text-gray-500">
                    <span className="flex items-center">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-2"></div>
                      15+ Years Experience
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
        
        {/* Logo - Center */}
        <div className="flex-1 flex justify-center">
          <Link href="/" className="flex items-center py-2">
            {siteSettings?.logo ? (
              <Image
                src={urlFor(siteSettings.logo).fit('max').width(240).url()}
                alt={siteSettings.logo.alt || siteSettings.siteTitle || "Gratus India"}
                width={140}
                height={48}
                sizes="140px"
                quality={85}
                className="max-h-12 w-auto object-contain"
                priority
              />
            ) : (
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
                {siteSettings?.siteTitle || "Gratus India"}
              </div>
            )}
          </Link>
        </div>
        
        {/* Right spacer for balance */}
        <div className="w-10"></div>
      </div>
    </header>
  );
}