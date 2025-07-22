"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { SiteSettings } from "@/types";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/where-to-buy", label: "Where to Buy" },
  { href: "/dealers", label: "Dealers" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

interface NavbarProps {
  siteSettings?: SiteSettings;
}

export default function Navbar({ siteSettings }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const navRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<{ [key: string]: HTMLAnchorElement | null }>({});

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
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 mx-auto">
        <Link href="/" className="flex items-center space-x-2">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-2xl font-bold text-transparent">
            {siteSettings?.siteTitle || "Gratus India"}
          </div>
        </Link>

        <nav 
          ref={navRef}
          className="hidden md:flex items-center space-x-8 relative h-full"
          onMouseLeave={() => setHoveredItem(null)}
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


        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <div className="flex flex-col space-y-6 mt-6">
              <Link
                href="/"
                className="flex items-center space-x-2"
                onClick={() => setIsOpen(false)}
              >
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
                  {siteSettings?.siteTitle || "Gratus India"}
                </div>
              </Link>
              <nav className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-lg font-medium transition-colors hover:text-primary"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}