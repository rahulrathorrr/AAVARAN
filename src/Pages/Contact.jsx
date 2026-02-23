import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Clock, CheckCircle2, Loader2, Globe } from 'lucide-react';

const Contact = () => {
  const [formStatus, setFormStatus] = useState('idle'); // 'idle' | 'submitting' | 'success'

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulating an API call with setTimeout
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  return (
    <div className="bg-[#114B3A] text-white min-h-screen pt-32 pb-24 font-sans overflow-hidden relative">
      
      {/* Global Blended Background Image - Abstract Map/Connections */}
      <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069&auto=format&fit=crop')", backgroundSize: 'cover', backgroundAttachment: 'fixed', backgroundPosition: 'center' }} />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#114B3A] via-transparent to-[#114B3A]" />

      {/* ================= PAGE HEADER ================= */}
      <section className="px-6 max-w-7xl mx-auto relative z-10 mb-16">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="md:w-3/4 lg:w-2/3">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif mb-8 text-white uppercase tracking-wide">
            Contact
          </h1>
          <p className="text-[#a8d5c4] text-xl md:text-2xl leading-relaxed font-light">
            We respond to every genuine inquiry. Share your challenge or question and we will reply with something useful - not a scripted sales response.
          </p>
        </motion.div>
      </section>

      {/* ================= CONTACT INFO & FORM SECTION ================= */}
      <section className="px-6 max-w-7xl mx-auto relative z-10 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* LEFT COLUMN: Contact Details */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer} className="lg:col-span-5 space-y-10">
            
            {/* Our Office */}
            <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 rounded-3xl border border-[#207a61] shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="text-[#54a48b] w-6 h-6" />
                <h2 className="text-2xl font-serif text-white">Our Office</h2>
              </div>
              <p className="text-white font-bold tracking-wide mb-2">AAVARAN TECHNOLOGIES LLP</p>
              <p className="text-[#a8d5c4] font-light leading-relaxed">
                801, Odyssey IT Park, Road No. 09, Wagle Estate, Wagle I.E., Thane, Maharashtra – 400604, India
              </p>
            </motion.div>

            {/* Direct Contact */}
            <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 rounded-3xl border border-[#207a61] shadow-xl">
              <h2 className="text-2xl font-serif text-white mb-6">Direct Contact</h2>
              <ul className="space-y-4 text-[#e2f1ec] font-light">
                <li>
                  <span className="block text-[#54a48b] text-sm uppercase tracking-wider font-bold mb-1">New Projects & General Inquiries:</span>
                  <a href="mailto:hello@aavarandigital.in" className="hover:text-white transition-colors">hello@aavarandigital.in</a>
                </li>
                <li>
                  <span className="block text-[#54a48b] text-sm uppercase tracking-wider font-bold mb-1">Technical Support (Active Clients):</span>
                  <a href="mailto:support@aavarandigital.in" className="hover:text-white transition-colors">support@aavarandigital.in</a>
                </li>
                <li>
                  <span className="block text-[#54a48b] text-sm uppercase tracking-wider font-bold mb-1">Sales & Partnership Inquiries:</span>
                  <a href="mailto:sales@aavarandigital.in" className="hover:text-white transition-colors">sales@aavarandigital.in</a>
                </li>
                <li>
                  <span className="block text-[#54a48b] text-sm uppercase tracking-wider font-bold mb-1">Career Applications:</span>
                  <a href="mailto:careers@aavarandigital.in" className="hover:text-white transition-colors">careers@aavarandigital.in</a>
                </li>
                <li className="pt-2">
                  <div className="flex items-center gap-2">
                    <Globe className="text-[#54a48b] w-4 h-4" />
                    <span className="text-[#54a48b] text-sm uppercase tracking-wider font-bold">Website:</span>
                  </div>
                  <a href="https://www.aavarandigital.in" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">www.aavarandigital.in</a>
                </li>
              </ul>
            </motion.div>

            {/* Availability */}
            <motion.div variants={fadeUp} className="bg-[#0c3a2c] p-8 rounded-3xl border border-[#207a61] shadow-xl flex gap-4 items-start">
              <Clock className="text-[#54a48b] w-8 h-8 flex-shrink-0 mt-1" />
              <p className="text-[#a8d5c4] font-light leading-relaxed">
                We are available Monday through Friday, 10:00 AM – 6:30 PM IST. We aim to respond to all inquiries within one business day.
              </p>
            </motion.div>

          </motion.div>

          {/* RIGHT COLUMN: Contact Form */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeUp} className="lg:col-span-7">
            <div className="bg-[#165a46] p-8 md:p-12 rounded-[2.5rem] border border-[#207a61] shadow-2xl h-full">
              
              {formStatus === 'success' ? (
                // Success State UI
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  className="h-full flex flex-col items-center justify-center text-center py-20"
                >
                  <CheckCircle2 className="w-20 h-20 text-[#54a48b] mb-6" />
                  <h3 className="text-3xl font-serif text-white mb-4">Message Sent</h3>
                  <p className="text-[#a8d5c4] text-lg font-light">
                    Thank you. A member of our team will review your submission and respond within one business day.
                  </p>
                  <button 
                    onClick={() => setFormStatus('idle')}
                    className="mt-8 bg-transparent border-2 border-[#54a48b] text-white px-8 py-3 rounded-full font-bold hover:bg-[#18614c] hover:border-white transition-all duration-300"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                // Form UI
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold tracking-wider text-[#a8d5c4] uppercase">Full Name (required)</label>
                      <input required type="text" className="w-full bg-[#114B3A] border border-[#207a61] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#54a48b] focus:ring-1 focus:ring-[#54a48b] transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold tracking-wider text-[#a8d5c4] uppercase">Company or Organization (required)</label>
                      <input required type="text" className="w-full bg-[#114B3A] border border-[#207a61] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#54a48b] focus:ring-1 focus:ring-[#54a48b] transition-colors" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold tracking-wider text-[#a8d5c4] uppercase">Business Email (required)</label>
                      <input required type="email" className="w-full bg-[#114B3A] border border-[#207a61] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#54a48b] focus:ring-1 focus:ring-[#54a48b] transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold tracking-wider text-[#a8d5c4] uppercase">Phone Number (optional)</label>
                      <input type="tel" className="w-full bg-[#114B3A] border border-[#207a61] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#54a48b] focus:ring-1 focus:ring-[#54a48b] transition-colors" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold tracking-wider text-[#a8d5c4] uppercase">I am looking for:</label>
                    <select className="w-full bg-[#114B3A] border border-[#207a61] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#54a48b] focus:ring-1 focus:ring-[#54a48b] transition-colors appearance-none cursor-pointer">
                      <option value="" disabled selected>Select an option</option>
                      <option value="Software Development">Software Development</option>
                      <option value="Cloud & Infrastructure">Cloud & Infrastructure</option>
                      <option value="IT Consulting">IT Consulting</option>
                      <option value="Cybersecurity">Cybersecurity</option>
                      <option value="Data & Analytics">Data & Analytics</option>
                      <option value="Managed IT">Managed IT</option>
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold tracking-wider text-[#a8d5c4] uppercase">Tell us about your requirement (required, 50–600 characters)</label>
                    <textarea 
                      required 
                      minLength={50} 
                      maxLength={600} 
                      rows={5}
                      className="w-full bg-[#114B3A] border border-[#207a61] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#54a48b] focus:ring-1 focus:ring-[#54a48b] transition-colors resize-none" 
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold tracking-wider text-[#a8d5c4] uppercase">How did you find us?</label>
                    <select className="w-full bg-[#114B3A] border border-[#207a61] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#54a48b] focus:ring-1 focus:ring-[#54a48b] transition-colors appearance-none cursor-pointer">
                      <option value="" disabled selected>Select an option</option>
                      <option value="Search">Search</option>
                      <option value="LinkedIn">LinkedIn</option>
                      <option value="Referral">Referral</option>
                      <option value="Event">Event</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <button 
                    type="submit" 
                    disabled={formStatus === 'submitting'}
                    className="w-full sm:w-auto mt-4 bg-white text-[#114B3A] px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-200 hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed"
                  >
                    {formStatus === 'submitting' ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </section>

      {/* ================= FREQUENTLY ASKED QUESTIONS ================= */}
      <section className="px-6 max-w-4xl mx-auto relative z-10 border-t border-[#207a61] pt-20">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeUp} className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-white">Frequently Asked Questions</h2>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.05 }} variants={staggerContainer} className="space-y-6">
          
          {/* FAQ 1 */}
          <motion.div variants={fadeUp} className="bg-[#165a46]/50 p-8 rounded-2xl border border-[#207a61]">
            <h3 className="text-xl font-bold mb-3 text-white">Do you work with clients outside Thane or Maharashtra?</h3>
            <p className="text-[#a8d5c4] font-light leading-relaxed">
              Yes. We work with clients across India and can support international clients in compatible time zones. The majority of our work is delivered remotely, with on-site visits scheduled where genuinely required. Being based in the Mumbai Metropolitan Region also means we are easily accessible to clients across the region for in-person meetings.
            </p>
          </motion.div>

          {/* FAQ 2 */}
          <motion.div variants={fadeUp} className="bg-[#165a46]/50 p-8 rounded-2xl border border-[#207a61]">
            <h3 className="text-xl font-bold mb-3 text-white">What happens after I submit a contact form?</h3>
            <p className="text-[#a8d5c4] font-light leading-relaxed">
              A member of our team will review your submission and respond within one business day. If your inquiry is for a project, the initial response will typically include a few clarifying questions and a proposed time for an introductory call. We do not follow up with mass email campaigns or automated sequences.
            </p>
          </motion.div>

          {/* FAQ 3 */}
          <motion.div variants={fadeUp} className="bg-[#165a46]/50 p-8 rounded-2xl border border-[#207a61]">
            <h3 className="text-xl font-bold mb-3 text-white">How do you price your services?</h3>
            <p className="text-[#a8d5c4] font-light leading-relaxed">
              Pricing depends on engagement type and scope. Project-based work is priced on a fixed-fee or time-and-materials basis depending on how well-defined the requirements are at the outset. Managed services and consulting retainers are priced on a monthly basis. We discuss commercial structure transparently early in the conversation - there are no hidden fees and no surprise scope charges.
            </p>
          </motion.div>

          {/* FAQ 4 */}
          <motion.div variants={fadeUp} className="bg-[#165a46]/50 p-8 rounded-2xl border border-[#207a61]">
            <h3 className="text-xl font-bold mb-3 text-white">Will you sign an NDA before discussing our project?</h3>
            <p className="text-[#a8d5c4] font-light leading-relaxed">
              Yes, without hesitation. Confidentiality is a standard professional baseline for us. We can execute a mutual NDA before any substantive project discussion. Please mention it when you first reach out and we will turn it around promptly.
            </p>
          </motion.div>

          {/* FAQ 5 */}
          <motion.div variants={fadeUp} className="bg-[#165a46]/50 p-8 rounded-2xl border border-[#207a61]">
            <h3 className="text-xl font-bold mb-3 text-white">Can you complement our existing internal team?</h3>
            <p className="text-[#a8d5c4] font-light leading-relaxed">
              Yes. Team augmentation and collaborative development are common engagement models for us. We can provide specialist engineers, embed into an existing delivery workflow, or run parallel workstreams alongside your team. We are adaptable to both fully-outsourced and co-development structures.
            </p>
          </motion.div>

          {/* FAQ 6 */}
          <motion.div variants={fadeUp} className="bg-[#165a46]/50 p-8 rounded-2xl border border-[#207a61]">
            <h3 className="text-xl font-bold mb-3 text-white">What does your post-project support look like?</h3>
            <p className="text-[#a8d5c4] font-light leading-relaxed">
              We offer three post-delivery options: a standard warranty period covering bug fixes at no additional charge; a flexible retainer for ad hoc enhancements and support; and a structured managed services agreement for clients requiring ongoing SLA-backed operations support. Details are scoped and documented as part of every engagement.
            </p>
          </motion.div>

        </motion.div>
      </section>

    </div>
  );
};

export default Contact;