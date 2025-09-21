"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, MessageCircle, Settings } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <>
      <nav className="bg-primary text-primary-foreground sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-3 bounce-hover">
              <div className="relative">
                <Image
                  src="/rp-tech-logo-transparent.png"
                  alt="RP Tech Solutions"
                  width={60}
                  height={60}
                  className="logo-white-text"
                />
                <Settings className="absolute -top-1 -right-1 w-4 h-4 text-accent animate-spin-slow" />
              </div>
              <div className="text-xl font-bold text-primary-foreground">RP Tech Solutions</div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-link-hover font-medium text-primary-foreground hover:text-accent"
                >
                  {item.label}
                </Link>
              ))}
              {/* Enhanced call button with glow effect */}
              <Button variant="secondary" size="sm" className="ml-4 glow-hover" asChild>
                <a href="tel:+917574941798">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </a>
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(!isOpen)}
                className="text-primary-foreground hover:text-accent scale-hover"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-primary border-t border-primary-foreground/20">
                {/* Enhanced mobile navigation links */}
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-3 py-2 text-primary-foreground hover:text-accent transition-all duration-300 hover:translate-x-2"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="px-3 py-2">
                  <Button variant="secondary" size="sm" className="w-full glow-hover" asChild>
                    <a href="tel:+917574941798">
                      <Phone className="w-4 h-4 mr-2" />
                      Call Now
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
        <Button
          size="lg"
          className="bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg relative"
          asChild
        >
          <a href="https://wa.me/917574941798" target="_blank" rel="noopener noreferrer">
            <MessageCircle className="w-6 h-6" />
            <Settings className="absolute -top-1 -right-1 w-3 h-3 animate-spin-reverse" />
          </a>
        </Button>
        <Button
          size="lg"
          className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full shadow-lg relative"
          asChild
        >
          <a href="tel:+917574941798">
            <Phone className="w-6 h-6" />
            <Settings className="absolute -top-1 -right-1 w-3 h-3 animate-pulse-gear" />
          </a>
        </Button>
      </div>
    </>
  )
}
