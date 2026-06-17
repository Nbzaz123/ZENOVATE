import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollReveal from '@/components/animations/ScrollReveal';
import { contactInfo } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Refund Policy',
  description: 'Refund Policy for Zenovate Solutions. Understand our refund conditions for design, development, and marketing services.',
};

export default function RefundPolicyPage() {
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
                Refund <span className="text-gradient-brand">Policy</span>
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
                  At Zenovate Solutions, we strive to deliver outstanding creative design, engineering, and digital marketing services. Because our work involves custom asset production and specialized tech development, we have established a clear Refund Policy to govern deposit payments, service cancellations, and deliverables.
                </p>

                <div>
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    1. General Policy Scope
                  </h2>
                  <p className="text-body-md text-gray">
                    This policy applies to all clients, projects, retainers, and milestone contracts. It defines the limits and terms under which refunds may be requested or processed for our agency service offerings.
                  </p>
                </div>

                <div>
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    2. Non-Refundable Deliverables & Services
                  </h2>
                  <p className="text-body-md text-gray mb-3">
                    Due to the highly customized nature of our creative and technical efforts, the following services and items are strictly non-refundable:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-body-md text-gray">
                    <li><strong>Custom Creative Work:</strong> Completed graphic designs, branding guides, social assets, and finalized video edits.</li>
                    <li><strong>Launched Code:</strong> Custom website builds, custom software modules, databases, and application code deployed to staging or production servers.</li>
                    <li><strong>Platform Ad Spend:</strong> Any money spent directly on advertising networks (Meta Ads, Google Ads, TikTok Ads). We do not control and cannot refund ad network billing.</li>
                    <li><strong>Consulting & Strategy:</strong> Time spent conducting research, marketing audits, writing ad scripts, and compiling campaign strategies.</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    3. Refund Eligibility & Deposits
                  </h2>
                  <p className="text-body-md text-gray mb-3">
                    Refund eligibility depends on the stage of the project:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-body-md text-gray">
                    <li><strong>Prior to Project Kickoff:</strong> If a client pays a project deposit but requests cancellation in writing before Zenovate Solutions begins discovery meetings, research, or asset design, they are eligible for a refund of the deposit, minus a 10% administrative and processing fee.</li>
                    <li><strong>During Active Project Phases:</strong> If a client requests cancellation mid-project, work completed up to that point will be calculated on an hourly basis (or milestone percent). The remaining unearned portion of any advance payment will be refunded. If completed milestones exceed the deposit, the client is responsible for paying the outstanding balance.</li>
                    <li><strong>Monthly Retainers:</strong> Monthly retainer packages (e.g. ongoing social management, monthly ad optimization) require 14 days written notice before the next billing cycle for cancellation. Retainer fees for the current month are non-refundable.</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    4. How to Request a Refund
                  </h2>
                  <p className="text-body-md text-gray mb-3">
                    To submit a formal request for service cancellation and refund evaluation, please perform the following:
                  </p>
                  <ul className="list-decimal pl-6 space-y-2 text-body-md text-gray">
                    <li>Send an email to our billing team with the subject line <strong>&quot;Refund Request - [Your Company Name]&quot;</strong>.</li>
                    <li>Detail the project name, the invoice number, the reasons for requesting cancellation, and specific issues or dissatisfactions, if any.</li>
                    <li>Attach copies of relevant project milestones, communication transcripts, or billing logs.</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    5. Processing Timeline
                  </h2>
                  <p className="text-body-md text-gray">
                    Once a refund request is received, our management and billing teams will audit project files, work logs, and deliverables within 5 to 7 business days. We will notify you of the final outcome and approved refund amount. Approved refunds are processed via the original payment method (bank transfer, card payment, or Stripe transaction) and may take 5 to 10 additional business days to clear, depending on banking institutions.
                  </p>
                </div>

                <div className="pt-6 border-t border-outline-variant/30">
                  <h2 className="text-headline-md text-navy mb-4 font-semibold">
                    6. Billing Support
                  </h2>
                  <p className="text-body-md text-gray mb-4">
                    For billing discrepancies, invoice clarifications, or refund inquiries, please contact our financial coordinators:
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
