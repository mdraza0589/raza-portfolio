import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Copy,
  Check,
  Linkedin,
  MessageCircle,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import MagneticButton from '../ui/MagneticButton';
import SpotlightSurface from '../ui/SpotlightSurface';

export default function ContactSection({ index = '04', showHeading = true }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const encodedWhatsapp = encodeURIComponent(PROFILE.whatsappMessage);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-20 md:py-32 bg-[#192630]/45"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {showHeading && (
          <SectionHeading
            index={index}
            eyebrow="Get In Touch"
            title="Let's build something reliable."
            description="Available for freelance projects, product collaborations, and full-time software engineering roles."
          />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Primary Direct Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <SpotlightSurface className="h-full rounded-xl border border-[#A7B8CC]/15 bg-[#202F3A]/85 p-6 sm:p-8 backdrop-blur-[2px]">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4C9AFF] mb-6">
                Direct Channels
              </p>

              <div className="space-y-5">
                {/* Email */}
                <div className="flex items-start justify-between gap-3 pb-5 border-b border-[#A7B8CC]/12">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#A7B8CC]/15 bg-[#101820]/80 text-[#4C9AFF]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#8B9BAA]">
                        Email
                      </p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="mt-0.5 block break-all sm:break-normal sm:truncate text-sm sm:text-base font-medium text-[#E8EDF2] hover:text-[#4C9AFF] transition-colors"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    data-cursor="Copy"
                    aria-label="Copy email address"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#A7B8CC]/15 bg-[#101820]/80 text-[#8B9BAA] transition-colors hover:border-[#4C9AFF]/50 hover:text-[#E8EDF2]"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-[#70C1B3]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3.5 pb-5 border-b border-[#A7B8CC]/12">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#A7B8CC]/15 bg-[#101820]/80 text-[#70C1B3]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#8B9BAA]">
                      Phone
                    </p>
                    <a
                      href={PROFILE.phoneHref}
                      className="mt-0.5 block text-sm sm:text-base font-medium text-[#E8EDF2] hover:text-[#70C1B3] transition-colors"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#A7B8CC]/15 bg-[#101820]/80 text-[#A7B8CC]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#8B9BAA]">
                      Based In
                    </p>
                    <p className="mt-0.5 text-sm sm:text-base font-medium text-[#E8EDF2]">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>
            </SpotlightSurface>
          </motion.div>

          {/* Right Quick Actions & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6 rounded-xl border border-[#A7B8CC]/15 bg-[#101820]/75 p-6 sm:p-8 backdrop-blur-[2px]"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#70C1B3] mb-3">
                Connect Online
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#E8EDF2] leading-snug">
                Reach out directly on your preferred platform.
              </h3>
              <p className="mt-3 text-sm text-[#8B9BAA] leading-relaxed">
                Whether you have a mobile app idea, a full-stack web product, or a role to discuss, I typically respond quickly via email or WhatsApp.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <MagneticButton className="w-full sm:flex-1">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#4C9AFF] px-4 py-3 text-sm font-semibold text-[#101820] transition-colors hover:bg-[#66AAFF]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email Me</span>
                  </a>
                </MagneticButton>
                <MagneticButton className="w-full sm:flex-1">
                  <a
                    href={`https://wa.me/${PROFILE.whatsapp}?text=${encodedWhatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#70C1B3]/40 bg-[#192630] px-4 py-3 text-sm font-medium text-[#70C1B3] transition-colors hover:border-[#70C1B3] hover:bg-[#70C1B3]/10"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                </MagneticButton>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#A7B8CC]/18 bg-[#192630]/85 px-3.5 py-2 text-xs font-medium text-[#E8EDF2] transition-colors hover:border-[#4C9AFF]/55 hover:text-[#4C9AFF]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.legacyPortfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#A7B8CC]/14 px-3 py-2 font-mono text-[11px] text-[#8B9BAA] transition-colors hover:border-[#A7B8CC]/35 hover:text-[#E8EDF2]"
                >
                  <span>Previous Site</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
