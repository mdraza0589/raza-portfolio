import React, { useState } from 'react';
import { SITE } from '../../data/SiteData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 800);
  };

  const defaultMessage = encodeURIComponent(
    "Hello Raza,\nI visited your portfolio and I want to connect with you."
  );

  return (
    <main className="pt-20 md:pt-28 pb-12 md:pb-16 max-w-[1120px] mx-auto px-4 md:px-8">
      {/* Header Section */}
      <section className="mb-8 md:mb-12 animate-fade-in-up stagger-1">
        <div className="inline-flex items-center space-x-2 bg-[#b0f0d6] text-[#0b513d] px-3 py-1 rounded-full text-xs font-semibold mb-3">
          <span className="w-2 h-2 bg-[#002117] rounded-full animate-pulse"></span>
          <span>Open for new opportunities & collaborations</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#003527] mb-2 leading-tight">
          Let's Work Together
        </h1>
        <p className="text-xs md:text-sm text-[#575e70] max-w-xl leading-relaxed">
          Have a project in mind, need technical consultation, or want to discuss full-stack engineering roles? Send me a message below or reach out directly.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 animate-fade-in-up stagger-2">
        {/* <div className="lg:col-span-7 bg-white p-5 md:p-8 rounded-xl border border-[#bfc9c3]/30 card-shadow">
          <h2 className="text-base md:text-xl font-bold text-[#151c27] mb-4">Send a Message</h2>

          {submitted && (
            <div className="mb-4 p-3 bg-[#b0f0d6] text-[#002117] text-xs md:text-sm rounded-lg flex items-center gap-2">
              <span className="material-symbols-outlined text-base">check_circle</span>
              <span>Thank you! Your message has been sent successfully. I will get back to you soon.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#151c27] mb-1">Your Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  className="w-full px-3 py-2 text-xs md:text-sm rounded-lg border border-[#bfc9c3] focus:outline-none focus:border-[#003527] bg-[#f9f9ff]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#151c27] mb-1">Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full px-3 py-2 text-xs md:text-sm rounded-lg border border-[#bfc9c3] focus:outline-none focus:border-[#003527] bg-[#f9f9ff]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#151c27] mb-1">Subject</label>
              <input
                type="text"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project Inquiry / Job Opportunity"
                className="w-full px-3 py-2 text-xs md:text-sm rounded-lg border border-[#bfc9c3] focus:outline-none focus:border-[#003527] bg-[#f9f9ff]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#151c27] mb-1">Message</label>
              <textarea
                name="message"
                rows="4"
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your project, timeline, or query..."
                className="w-full px-3 py-2 text-xs md:text-sm rounded-lg border border-[#bfc9c3] focus:outline-none focus:border-[#003527] bg-[#f9f9ff]"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-[#064e3b] text-white px-6 py-2.5 rounded-xl text-xs md:text-sm font-semibold hover:bg-opacity-90 transition-all flex items-center gap-2 shadow-sm"
            >
              <span>{loading ? 'Sending...' : 'Send Message'}</span>
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </form>
        </div> */}

        {/* Contact Info Sidebar */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-5 md:p-6 rounded-xl border border-[#bfc9c3]/30 card-shadow">
            <h3 className="text-sm md:text-base font-bold text-[#151c27] mb-4">Contact Information</h3>
            <div className="space-y-4 text-xs md:text-sm">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined p-2 bg-[#e7eefe] text-[#003527] rounded-lg">mail</span>
                <div>
                  <p className="text-[10px] text-[#575e70] uppercase font-semibold">Email</p>
                  <a href="mailto:razamohammad0589@gmail.com" className="font-medium text-[#151c27] hover:text-[#003527]">
                    razamohammad0589@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined p-2 bg-[#e7eefe] text-[#003527] rounded-lg">call</span>
                <div>
                  <p className="text-[10px] text-[#575e70] uppercase font-semibold">Phone</p>
                  <a href="tel:+916268053340" className="font-medium text-[#151c27] hover:text-[#003527]">
                    +91 6268053340
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined p-2 bg-[#e7eefe] text-[#003527] rounded-lg">location_on</span>
                <div>
                  <p className="text-[10px] text-[#575e70] uppercase font-semibold">Location</p>
                  <p className="font-medium text-[#151c27]">Delhi, India</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#151c27] text-white p-5 md:p-6 rounded-xl shadow-lg">
            <h3 className="text-sm md:text-base font-bold mb-2">Connect on Socials</h3>
            <p className="text-xs text-[#c0c6db] mb-4">Feel free to connect or follow my developer activity on GitHub and LinkedIn.</p>
            <div className="flex flex-wrap gap-2">
              <a
                href={`https://wa.me/${SITE.whatsapp}?text=${defaultMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
              >
                Whatsapp
              </a>
              <a
                href="https://www.linkedin.com/in/mohammad-raza-493623237/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="w-full lg:col-span-6 flex items-center justify-center">
          <img
            src="/assets/contactme.png"
            alt="Contact Me"
            className="w-full h-auto max-h-[650px] object-contain"
          />
        </div>
      </div>


    </main>
  );
}
