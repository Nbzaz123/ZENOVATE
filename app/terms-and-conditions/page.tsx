import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollReveal from '@/components/animations/ScrollReveal';
import { contactInfo } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and Conditions of service for Zenovate Solutions agency.',
};

export default function TermsAndConditionsPage() {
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
                Terms & <span className="text-gradient-brand">Conditions</span>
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
                  Welcome to Zenovate Solutions. These Terms & Conditions govern your relationship with us and apply to all projects, deliverables, and agency services provided by our team. By signing a project proposal, paying an invoice, or accessing our services, you accept and agree to comply with these terms.
                </p>

                <div>
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    1. Acceptance & Service Scope
                  </h2>
                  <p className="text-body-md text-gray mb-3">
                    Zenovate Solutions provides professional creative and technology solutions, including but not limited to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-body-md text-gray">
                    <li>Graphic Design & Branding Identity</li>
                    <li>Video Editing & Motion Graphics Production</li>
                    <li>Website Development & Platform Maintenance</li>
                    <li>Custom Software Engineering & Mobile App Development</li>
                    <li>User-Generated Content (UGC) Ads & Creative Management</li>
                    <li>Digital Marketing Strategy & Social Media Management</li>
                    <li>Paid Search & Meta Ads Campaign Management</li>
                  </ul>
                  <p className="text-body-md text-gray mt-3">
                    Each campaign or project will operate under a specific Statement of Work (SOW) or proposal defining scope, timelines, fees, and revisions.
                  </p>
                </div>

                <div>
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    2. Client Responsibilities
                  </h2>
                  <p className="text-body-md text-gray mb-3">
                    To deliver projects within schedule, clients must cooperate in good faith:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-body-md text-gray">
                    <li><strong>Asset Provisioning:</strong> Provide high-quality brand assets, logo files, copywriting materials, and footage required for production.</li>
                    <li><strong>Approvals & Sign-offs:</strong> Review creative mockups or code prototypes and provide structured feedback within designated review windows (standard 3-5 business days).</li>
                    <li><strong>Account Access:</strong> Grant secure, restricted access to ad managers (e.g. Meta Ads Manager) or web hosting environments where necessary.</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    3. Payments, Milestones & Retainers
                  </h2>
                  <p className="text-body-md text-gray">
                    All prices are specified in the project proposal and are exclusive of platform ad spend. Projects generally require an upfront deposit (e.g., 50%) before commencement, with remaining balances due upon milestones or delivery. Monthly marketing, consulting, and maintenance services operate on a retainer basis, billed in advance on the 1st of each month. Late payments may result in immediate suspension of active software development, video editing, or ad campaign execution.
                  </p>
                </div>

                <div>
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    4. Intellectual Property Rights
                  </h2>
                  <p className="text-body-md text-gray">
                    Upon receipt of full and final payment, Zenovate Solutions transfers and assigns to the Client all intellectual property rights, titles, and interests in the final deliverables (e.g. source code, custom graphics, edited video exports). Zenovate Solutions retains ownership of all working assets, design templates, software libraries, and internal frameworks developed prior to or independently of the client project.
                  </p>
                </div>

                <div>
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    5. Limitation of Liability
                  </h2>
                  <p className="text-body-md text-gray">
                    To the maximum extent permitted by law, Zenovate Solutions shall not be liable for any indirect, incidental, special, or consequential damages. This includes, without limitation, loss of profits, advertising cost losses, server downtimes, or sales variations resulting from ad performance fluctuations, software bugs, or changes to third-party algorithms (such as Meta or Google platform policies).
                  </p>
                </div>

                <div>
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    6. Project Termination
                  </h2>
                  <p className="text-body-md text-gray">
                    Either party may terminate an agreement with written notice (standard 14 or 30 days) if the other party breaches material obligations. In the event of early termination, the client will be invoiced for all hours logged and deliverables completed up to the date of cancellation. Upfront deposits are handled in accordance with our Refund Policy.
                  </p>
                </div>

                <div>
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    7. Governing Law
                  </h2>
                  <p className="text-body-md text-gray">
                    These Terms & Conditions and any dispute arising out of project agreements shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law principles.
                  </p>
                </div>

                <div className="pt-6 border-t border-outline-variant/30">
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    8. Contact Details
                  </h2>
                  <p className="text-body-md text-gray mb-4">
                    If you have questions regarding these terms, or if you need to coordinate contract reviews, please reach out to our legal coordinators:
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
