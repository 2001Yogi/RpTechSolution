import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MessageCircle, Settings } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative">
                <Image
                  src="/rp-tech-logo.png"
                  alt="RP Tech Solutions"
                  width={32}
                  height={32}
                  className="gear-hover logo-transparent logo-no-bg logo-hover"
                />
                <Settings className="absolute -top-1 -right-1 w-2 h-2 text-accent animate-spin-slow" />
              </div>
              <h3 className="text-xl font-bold text-foreground">RP Tech Solutions</h3>
            </div>
            <p className="text-sm mb-4 leading-relaxed">
              Your trusted engineering and technical solutions partner providing comprehensive services for residential,
              commercial, and industrial projects across all sectors.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span className="text-sm">7574941798 | 7567405188</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span className="text-sm">rpprojectservice@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                <span className="text-sm">WhatsApp: 7574941798</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Settings className="w-4 h-4 text-accent animate-spin-reverse" />
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-sm hover:text-primary transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Settings className="w-4 h-4 text-accent animate-pulse-gear" />
              Our Services
            </h4>
            <ul className="space-y-2">
              <li>
                <span className="text-sm">HVAC Systems</span>
              </li>
              <li>
                <span className="text-sm">Plumbing & Piping</span>
              </li>
              <li>
                <span className="text-sm">Gypsum Works</span>
              </li>
              <li>
                <span className="text-sm">Tiles & Flooring</span>
              </li>
              <li>
                <span className="text-sm">Painting Services</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm">
            © 2025 RP Tech Solutions. All rights reserved. | Professional Engineering & Contracting Services
          </p>
        </div>
      </div>
    </footer>
  )
}
