import type { Metadata } from 'next';
import { Mail, Phone, MapPin } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollReveal from '@/components/animations/ScrollReveal';
import GlassCard from '@/components/ui/GlassCard';
import CTABand from '@/components/sections/CTABand';
import ContactForm from '@/components/sections/ContactForm';
import Contact3DAccent from './Contact3DAccent';
import { contactInfo, socialLinks } from '@/lib/constants';


export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with Zenovate Solutions. Let\'s discuss your project and build something extraordinary together.',
};

const infoCards = [
  {
    icon: Mail,
    label: 'Email',
    value: contactInfo.email,
    href: `mailto:${contactInfo.email}`,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: contactInfo.phone,
    href: `tel:${contactInfo.phone.replace(/\s/g, '')}`,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: contactInfo.location,
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-bg-light">
          <div className="section-container max-w-4xl">
            <ScrollReveal>
              <span className="text-label-caps text-primary inline-block mb-6">
                Contact
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h1 className="text-display-hero text-navy mb-8">
                Get In{' '}
                <span className="text-gradient-brand">Touch</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-body-lg text-gray max-w-2xl">
                Have a project in mind? We&apos;d love to hear about it. Fill
                out the form below and our team will get back to you within
                24 hours.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Form + Info */}
        <section className="py-16 bg-white">
          <div className="section-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Left: Form */}
              <ScrollReveal>
                <div>
                  <h2 className="text-headline-md text-navy mb-8">
                    Send us a message
                  </h2>
                  <ContactForm />
                </div>
              </ScrollReveal>

              {/* Right: Info + 3D */}
              <ScrollReveal delay={0.2}>
                <div>
                  <h2 className="text-headline-md text-navy mb-8">
                    Contact Info
                  </h2>

                  {/* Info cards */}
                  <div className="space-y-4 mb-10">
                    {infoCards.map((card) => {
                      const Icon = card.icon;
                      const Wrapper = card.href ? 'a' : 'div';
                      const wrapperProps = card.href
                        ? { href: card.href }
                        : {};

                      return (
                        <GlassCard
                          key={card.label}
                          className="p-5"
                        >
                          <Wrapper
                            {...wrapperProps}
                            className="flex items-center gap-4"
                          >
                            <div
                              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                              style={{ background: 'var(--gradient)' }}
                            >
                              <Icon size={18} className="text-white" />
                            </div>
                            <div>
                              <p className="text-label-caps text-gray mb-1">
                                {card.label}
                              </p>
                              <p className="text-navy font-medium text-sm">
                                {card.value}
                              </p>
                            </div>
                          </Wrapper>
                        </GlassCard>
                      );
                    })}
                  </div>

                  {/* Social Links */}
                  <div className="mb-10">
                    <h3 className="text-sm font-semibold text-navy mb-4">
                      Follow Us
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {socialLinks.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-lg border border-outline-variant/30 text-sm text-navy hover:border-primary hover:text-primary transition-all duration-300"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* 3D Accent */}
                  <Contact3DAccent />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <CTABand />
      </main>
      <Footer />
    </>
  );
}
