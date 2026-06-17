import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollReveal from '@/components/animations/ScrollReveal';
import { contactInfo } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Zenovate Solutions. Learn how we collect, use, and protect your personal data.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        {/* Hero */}
        <section className="pt-32 pb-16 bg-bg-light">
          <div className="section-container max-w-4xl">
            <ScrollReveal>
              <span className="text-label-caps text-primary inline-block mb-6">
                Legal Documentation
              </span>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="text-display-hero text-navy mb-4">
                Privacy <span className="text-gradient-brand">Policy</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-body-md text-gray">
                Last updated: June 14, 2026 | Placeholder Draft for Review
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 bg-white">
          <div className="section-container max-w-4xl">
            <ScrollReveal>
              <div className="prose prose-navy max-w-none text-navy leading-relaxed space-y-10">
                <p className="text-body-lg text-gray mb-8">
                  At Zenovate Solutions, we respect your privacy and are committed to protecting your personal data. This Privacy Policy describes how we collect, use, disclose, and safeguard your information when you visit our website, collaborate with us on projects, or use our creative and technology services.
                </p>

                <div>
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    1. Information We Collect
                  </h2>
                  <p className="text-body-md text-gray mb-3">
                    We may collect personal information that you voluntarily provide to us when you fill out contact forms, request services, or communicate with us. This information may include:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-body-md text-gray">
                    <li><strong>Contact Details:</strong> Your name, email address, phone number, and physical billing address.</li>
                    <li><strong>Business Information:</strong> Company name, role, industry, website URL, and details regarding your creative assets or software requirements.</li>
                    <li><strong>Media and Uploads:</strong> Video files, graphic designs, logo briefs, and other files you submit to us for creative processing.</li>
                    <li><strong>Automated Data:</strong> Your IP address, browser type, operating system, and interaction details collected via cookies and tracking pixels when visiting our site.</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    2. How We Use Your Information
                  </h2>
                  <p className="text-body-md text-gray mb-3">
                    We use the collected information for purposes centered around delivering premium agency services:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-body-md text-gray">
                    <li>To deliver and refine graphic designs, video edits, website development, software tools, UGC ads, and marketing campaigns.</li>
                    <li>To communicate with you regarding milestones, project scopes, revisions, and support.</li>
                    <li>To set up and manage paid ad campaigns (e.g. Meta ads, Google ads) on your behalf.</li>
                    <li>To analyze website usage statistics to improve user experience, site security, and functionality.</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    3. Cookies and Tracking Technologies
                  </h2>
                  <p className="text-body-md text-gray">
                    We utilize cookies, web beacons, and tracking pixels to analyze traffic and optimize marketing activities. Cookies enable us to store user preferences, track marketing effectiveness, and recognize returning browsers. You can configure your browser settings to reject cookies, though some features of our site may not function fully as a result.
                  </p>
                </div>

                <div>
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    4. Third-Party Services
                  </h2>
                  <p className="text-body-md text-gray">
                    We may share information with trusted third-party service providers (such as web hosting partners, payment processors, CRM tools, or analytics providers) to facilitate our services. These third parties are contractually obligated to handle data confidentially and only use it for the specified functions we request.
                  </p>
                </div>

                <div>
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    5. Data Security and Retention
                  </h2>
                  <p className="text-body-md text-gray">
                    Zenovate Solutions implements industry-standard administrative, physical, and technical security measures to protect client databases, source code, and design files from unauthorized access. We retain personal and project data only as long as necessary to fulfill business agreements and comply with legal requirements.
                  </p>
                </div>

                <div>
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    6. User Rights and Choices
                  </h2>
                  <p className="text-body-md text-gray">
                    Depending on your jurisdiction, you may have the right to access, correct, restrict, or request deletion of your personal data. To exercise these rights, or to opt-out of marketing emails, please contact us.
                  </p>
                </div>

                <div className="pt-6 border-t border-outline-variant/30">
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    7. Contact Us
                  </h2>
                  <p className="text-body-md text-gray mb-4">
                    For questions or concerns regarding this Privacy Policy, or to request access to your stored information, please reach out to our team:
                  </p>
                  <div className="bg-bg-light p-6 rounded-2xl border border-outline-variant/20 inline-block space-y-2">
                    <p className="text-body-md text-navy"><strong>Zenovate Solutions</strong></p>
                    <p className="text-body-md text-navy">
                      Email: <a href={`mailto:${contactInfo.email}`} className="text-primary hover:underline">{contactInfo.email}</a>
                    </p>
                    <p className="text-body-md text-navy">
                      Phone: <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="text-primary hover:underline">{contactInfo.phone}</a>
                    </p>
                    <p className="text-body-md text-navy">Location: {contactInfo.location}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
