import Link from 'next/link';
import Image from 'next/image';
import {
  Mail,
  Phone,
  MapPin
} from 'lucide-react';
import { FOOTER_SECTIONS, SOCIAL_LINKS } from '@/lib/constants';

function SocialIcon({ icon, className }: { icon: string; className?: string }) {
  if (icon === 'instagram') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
      </svg>
    );
  }
  if (icon === 'twitter') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
      </svg>
    );
  }
  if (icon === 'linkedin') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect width="4" height="12" x="2" y="9"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    );
  }
  if (icon === 'facebook') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <line x1="2" y1="12" x2="22" y2="12"/>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#050816] border-t border-white/5 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#0A56FF]/5 blur-[120px] pointer-events-none" />

      {/* Gradient divider line at top */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-[#0A56FF] to-transparent opacity-50" />

      <div className="section-container py-16 relative z-10">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 md:gap-12 lg:gap-8">
          {/* Column 1: Logo & Company Info */}
          <div className="lg:col-span-2 flex flex-col items-center text-center lg:items-start lg:text-left">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <Image
                src="/logo.png"
                alt="Zenovate Solutions Logo"
                width={32}
                height={32}
                className="w-8 h-8 object-contain"
              />
              <span className="font-display text-lg font-black tracking-[0.2em] text-white">
                ZENO<span className="text-[#0A56FF]">VATE</span>
              </span>
            </Link>
            <p className="text-[#94A3B8] text-sm leading-relaxed max-w-sm mx-auto lg:mx-0 mb-6">
              Empowering creators and enterprise teams with seamless, authentic Adobe Creative Cloud subscriptions and creative software access. Transform your creativity without limits.
            </p>
            {/* Social Icons */}
            <div className="flex items-center justify-center lg:justify-start gap-4">
              {SOCIAL_LINKS.map((link) => {
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-white hover:border-white/30 transition-all duration-300"
                    aria-label={link.label}
                  >
                    <SocialIcon icon={link.icon} className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Dynamic Footer Sections from Constants */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title} className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <h4 className="text-white font-display font-semibold text-sm tracking-wider uppercase mb-5">
                {section.title}
              </h4>
              <nav className="flex flex-col items-center lg:items-start gap-3.5">
                {section.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-[#94A3B8] hover:text-[#0A56FF] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>

        {/* Contact Info bar */}
        <div className="border-t border-white/5 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[#64748B] text-xs">
            &copy; {new Date().getFullYear()} Zenovate Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-6 flex-wrap justify-center text-xs text-[#64748B]">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/refund-policy" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Fallback icon component just in case
function GlobeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}
