'use client';

import { useState, type FormEvent, type ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Loader2, Send, ShieldCheck, Mail, MessageSquare, Clock } from 'lucide-react';
import ScrollReveal from '@/components/animations/ScrollReveal';
import SectionHeading from '@/components/ui/SectionHeading';
import MagneticButton from '@/components/ui/MagneticButton';

interface FormData {
  name: string;
  email: string;
  phone: string;
  plan: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    plan: 'individual',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);
    console.log('Sending message:', formData);

    // Simulate database submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-[#050816]">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[#0A56FF]/5 blur-[120px] pointer-events-none" />

      <div className="section-container relative z-10">
        <ScrollReveal>
          <SectionHeading
            label="GET IN TOUCH"
            title="Start Creating Today"
            subtitle="Ready to unlock your creative potential? Contact our team for immediate setup, customized group licenses, or enterprise support questions."
            align="center"
            gradient={true}
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16 items-start">
          {/* Form container - 7 Cols */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={0.1}>
              <div className="glass-card rounded-2xl p-5 sm:p-8 border border-white/5 bg-white/[0.01]">
                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="flex flex-col items-center justify-center py-12 text-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#0A56FF] to-[#A855F7] flex items-center justify-center mb-6 shadow-lg shadow-[#0a56ff]/20">
                        <CheckCircle size={32} className="text-white" />
                      </div>
                      <h3 className="font-display font-bold text-2xl text-white mb-3">Request Received!</h3>
                      <p className="text-[#94A3B8] text-sm md:text-base max-w-md">
                        Thank you for reaching out to Zenovate Solutions. An Adobe Creative Cloud subscription expert will email you and set up your license within 15 minutes.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Name */}
                        <div>
                          <label htmlFor="name" className="form-label">
                            Full Name <span className="text-[#FF0000]">*</span>
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className="form-input"
                          />
                          {errors.name && (
                            <p className="text-[#FF0000] text-xs mt-1 font-medium">{errors.name}</p>
                          )}
                        </div>

                        {/* Email */}
                        <div>
                          <label htmlFor="email" className="form-label">
                            Email Address <span className="text-[#FF0000]">*</span>
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="john@example.com"
                            className="form-input"
                          />
                          {errors.email && (
                            <p className="text-[#FF0000] text-xs mt-1 font-medium">{errors.email}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Phone */}
                        <div>
                          <label htmlFor="phone" className="form-label">
                            WhatsApp / Phone <span className="text-[#64748B]">(optional)</span>
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+1 (555) 000-0000"
                            className="form-input"
                          />
                        </div>

                        {/* License Type */}
                        <div>
                          <label htmlFor="plan" className="form-label">
                            License Interest
                          </label>
                          <select
                            id="plan"
                            name="plan"
                            value={formData.plan}
                            onChange={handleChange}
                            className="form-input select-custom"
                          >
                            <option value="individual">Individual Plan (Single User)</option>
                            <option value="team">Team Plan (2-15 Users)</option>
                            <option value="enterprise">Enterprise Plan (15+ Users)</option>
                          </select>
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label htmlFor="message" className="form-label">
                          Message / Specific Requirements <span className="text-[#FF0000]">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your creative team, specific Adobe applications you need, or any license activation questions..."
                          rows={4}
                          className="form-input resize-none"
                        />
                        {errors.message && (
                          <p className="text-[#FF0000] text-xs mt-1 font-medium">{errors.message}</p>
                        )}
                      </div>

                      {/* Submit */}
                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full sm:w-auto btn-magnetic btn-magnetic-primary flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 size={18} className="animate-spin" />
                              Sending Request...
                            </>
                          ) : (
                            <>
                              Send Message <Send size={16} />
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          </div>

          {/* Info Panel - 5 Cols */}
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal delay={0.2}>
              <div className="glass-card rounded-2xl p-5 sm:p-8 border border-white/5 bg-white/[0.01] flex flex-col gap-6">
                <h3 className="font-display font-bold text-xl text-white">License Benefits</h3>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0A56FF]/10 flex items-center justify-center shrink-0 border border-[#0A56FF]/20 text-[#0A56FF]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm mb-1">Genuine Authentic Access</h4>
                    <p className="text-[#94A3B8] text-xs leading-relaxed">
                      We activate subscriptions directly on your account. Download clean, safe updates directly from the official Adobe Creative Cloud Desktop application.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#A855F7]/10 flex items-center justify-center shrink-0 border border-[#A855F7]/20 text-[#A855F7]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm mb-1">15-Minute Response Time</h4>
                    <p className="text-[#94A3B8] text-xs leading-relaxed">
                      Our customer team works 24 hours a day. We activate and troubleshoot licenses immediately upon receipt of order.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FF9966]/10 flex items-center justify-center shrink-0 border border-[#FF9966]/20 text-[#FF9966]">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm mb-1">Direct Support Channel</h4>
                    <p className="text-[#94A3B8] text-xs leading-relaxed">
                      Skip automated bots. Chat directly with creative workflow specialists on WhatsApp, Telegram, or email.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Email contact info */}
            <ScrollReveal delay={0.3}>
              <div className="glass-card rounded-2xl p-6 border border-white/5 bg-white/[0.01] flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#94A3B8]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[#94A3B8] text-xs font-semibold uppercase tracking-wider">Direct Email</h4>
                  <a href="mailto:support@zenovate.solutions" className="text-white text-sm hover:text-[#0A56FF] transition-colors font-medium">
                    support@zenovate.solutions
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
