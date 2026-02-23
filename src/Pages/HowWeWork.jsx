import React from 'react';
import { motion } from 'framer-motion';

const HowWeWork = () => {
  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const fadeRight = {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  // Custom Bullet Component
  const Bullet = () => <span className="text-[#54a48b] mr-3 font-bold select-none">–</span>;

  return (
    <div className="bg-[#114B3A] text-white min-h-screen pt-32 pb-24 font-sans overflow-hidden">
      
      {/* ================= PAGE HEADER ================= */}
      <section className="px-6 max-w-7xl mx-auto relative z-10 mb-24">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="md:w-3/4 lg:w-2/3">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif mb-8 text-white uppercase tracking-wide">
            How We Work
          </h1>
          <p className="text-[#a8d5c4] text-xl md:text-2xl leading-relaxed font-light">
            Process is not red tape. At Aavaran, our delivery methodology exists to give clients confidence, reduce project risk, and produce results that hold up in production. Here is what working with us looks like, from first conversation through to long-term partnership.
          </p>
        </motion.div>
      </section>

      {/* ================= TIMELINE / PROCESS STAGES ================= */}
      <section className="relative py-12">
        {/* Blended Background Image */}
        <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop')", backgroundSize: 'cover', backgroundAttachment: 'fixed' }} />
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#114B3A] via-transparent to-[#114B3A]" />

        <div className="px-6 max-w-4xl mx-auto relative z-10">
          
          {/* Vertical Timeline Line */}
          <div className="border-l-2 border-[#207a61] pl-8 md:pl-16 space-y-20 py-10">

            {/* Stage 1 */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeRight} className="relative">
              {/* Timeline Dot */}
              <div className="absolute -left-[37px] md:-left-[69px] top-2 w-5 h-5 bg-[#54a48b] rounded-full border-4 border-[#114B3A] shadow-[0_0_0_4px_#207a61]" />
              
              <div className="bg-[#165a46]/90 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-[#207a61] shadow-xl hover:shadow-2xl transition-shadow duration-300">
                <h2 className="text-2xl md:text-3xl font-serif mb-6 text-white">Stage 1 - Discovery & Scope Definition</h2>
                <p className="text-[#a8d5c4] mb-6 font-light leading-relaxed">We do not propose solutions before we understand problems. The Discovery stage is a structured investment of time in understanding what you are trying to accomplish and the constraints within which we must accomplish it.</p>
                <p className="text-[#a8d5c4] mb-4 font-light leading-relaxed">In Discovery, we work with your stakeholders to document:</p>
                <ul className="space-y-3 text-[#e2f1ec] font-light mb-6">
                  <li className="flex items-start"><Bullet />The current technology landscape and existing systems</li>
                  <li className="flex items-start"><Bullet />Business objectives, user needs, and success metrics for the engagement</li>
                  <li className="flex items-start"><Bullet />Integration requirements, compliance considerations, and technical constraints</li>
                  <li className="flex items-start"><Bullet />Budget parameters, timeline expectations, and risk tolerance</li>
                </ul>
                <p className="text-[#a8d5c4] font-light leading-relaxed">Discovery concludes with a Scope Definition Document (SDD) - a written, agreed-upon description of what we are building, for whom, and to what specification. No development begins until this document is reviewed and confirmed by both parties.</p>
              </div>
            </motion.div>

            {/* Stage 2 */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeRight} className="relative">
              <div className="absolute -left-[37px] md:-left-[69px] top-2 w-5 h-5 bg-[#54a48b] rounded-full border-4 border-[#114B3A] shadow-[0_0_0_4px_#207a61]" />
              
              <div className="bg-[#165a46]/90 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-[#207a61] shadow-xl hover:shadow-2xl transition-shadow duration-300">
                <h2 className="text-2xl md:text-3xl font-serif mb-6 text-white">Stage 2 - Architecture & Delivery Planning</h2>
                <p className="text-[#a8d5c4] mb-4 font-light leading-relaxed">With scope confirmed, our technical leads design the solution architecture and development plan. Outputs from this stage include:</p>
                <ul className="space-y-3 text-[#e2f1ec] font-light mb-6">
                  <li className="flex items-start"><Bullet />Solution architecture documentation with technology stack rationale</li>
                  <li className="flex items-start"><Bullet />Data model and integration design</li>
                  <li className="flex items-start"><Bullet />Sprint-by-sprint delivery plan with defined milestones</li>
                  <li className="flex items-start"><Bullet />Risk register with identified mitigations</li>
                  <li className="flex items-start"><Bullet />Agreed communication cadence and escalation path</li>
                </ul>
                <p className="text-[#a8d5c4] font-light leading-relaxed">We share our project management workspace with clients so that project status, backlog, and open items are visible at all times - no waiting for status updates.</p>
              </div>
            </motion.div>

            {/* Stage 3 */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeRight} className="relative">
              <div className="absolute -left-[37px] md:-left-[69px] top-2 w-5 h-5 bg-[#54a48b] rounded-full border-4 border-[#114B3A] shadow-[0_0_0_4px_#207a61]" />
              
              <div className="bg-[#165a46]/90 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-[#207a61] shadow-xl hover:shadow-2xl transition-shadow duration-300">
                <h2 className="text-2xl md:text-3xl font-serif mb-6 text-white">Stage 3 - Agile Delivery</h2>
                <p className="text-[#a8d5c4] mb-4 font-light leading-relaxed">Development runs in two-week sprints. Each sprint is a structured, accountable delivery unit:</p>
                <ul className="space-y-3 text-[#e2f1ec] font-light mb-6">
                  <li className="flex items-start"><Bullet />Sprint planning: objectives aligned, tasks defined and estimated</li>
                  <li className="flex items-start"><Bullet />Daily development with internal code review and QA</li>
                  <li className="flex items-start"><Bullet />Client-facing demo at sprint close - working software, not slide decks</li>
                  <li className="flex items-start"><Bullet />Sprint acceptance: client reviews and formally accepts delivered items</li>
                  <li className="flex items-start"><Bullet />Retrospective: team-level reflection to improve the next sprint</li>
                </ul>
                <p className="text-[#a8d5c4] font-light leading-relaxed">Scope changes are handled through a transparent change management process - new requirements can enter the backlog and be prioritized between sprints without disrupting delivery in progress.</p>
              </div>
            </motion.div>

            {/* Stage 4 */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeRight} className="relative">
              <div className="absolute -left-[37px] md:-left-[69px] top-2 w-5 h-5 bg-[#54a48b] rounded-full border-4 border-[#114B3A] shadow-[0_0_0_4px_#207a61]" />
              
              <div className="bg-[#165a46]/90 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-[#207a61] shadow-xl hover:shadow-2xl transition-shadow duration-300">
                <h2 className="text-2xl md:text-3xl font-serif mb-6 text-white">Stage 4 - Quality Assurance</h2>
                <p className="text-[#a8d5c4] mb-4 font-light leading-relaxed">Quality is embedded throughout delivery, not added at the end. Our QA practices cover:</p>
                <ul className="space-y-3 text-[#e2f1ec] font-light">
                  <li className="flex items-start"><Bullet />Unit and integration tests written alongside functional code</li>
                  <li className="flex items-start"><Bullet />Automated test suites maintained across the delivery lifecycle</li>
                  <li className="flex items-start"><Bullet />Manual exploratory testing and edge case coverage</li>
                  <li className="flex items-start"><Bullet />Performance and load testing prior to production releases</li>
                  <li className="flex items-start"><Bullet />Security testing at each release boundary</li>
                  <li className="flex items-start"><Bullet />Client-side User Acceptance Testing (UAT) with structured sign-off</li>
                </ul>
              </div>
            </motion.div>

            {/* Stage 5 */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeRight} className="relative">
              <div className="absolute -left-[37px] md:-left-[69px] top-2 w-5 h-5 bg-[#54a48b] rounded-full border-4 border-[#114B3A] shadow-[0_0_0_4px_#207a61]" />
              
              <div className="bg-[#165a46]/90 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-[#207a61] shadow-xl hover:shadow-2xl transition-shadow duration-300">
                <h2 className="text-2xl md:text-3xl font-serif mb-6 text-white">Stage 5 - Deployment & Go-Live</h2>
                <p className="text-[#a8d5c4] mb-4 font-light leading-relaxed">A production release is a planned, controlled event. Our deployment process includes:</p>
                <ul className="space-y-3 text-[#e2f1ec] font-light">
                  <li className="flex items-start"><Bullet />Staging environment deployment and final stakeholder validation</li>
                  <li className="flex items-start"><Bullet />Production deployment with documented rollback protocol</li>
                  <li className="flex items-start"><Bullet />Post-deployment smoke testing and rapid issue triage</li>
                  <li className="flex items-start"><Bullet />Hypercare period: dedicated support in the days immediately following go-live</li>
                  <li className="flex items-start"><Bullet />Documentation handover covering technical, operational, and end-user materials</li>
                </ul>
              </div>
            </motion.div>

            {/* Stage 6 */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeRight} className="relative">
              <div className="absolute -left-[37px] md:-left-[69px] top-2 w-5 h-5 bg-[#54a48b] rounded-full border-4 border-[#114B3A] shadow-[0_0_0_4px_#207a61]" />
              
              <div className="bg-[#165a46]/90 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-[#207a61] shadow-xl hover:shadow-2xl transition-shadow duration-300">
                <h2 className="text-2xl md:text-3xl font-serif mb-6 text-white">Stage 6 - Post-Delivery Engagement</h2>
                <p className="text-[#a8d5c4] mb-4 font-light leading-relaxed">Most of our strongest client relationships started as projects and evolved into long-term partnerships. After delivery, we offer:</p>
                <ul className="space-y-3 text-[#e2f1ec] font-light">
                  <li className="flex items-start"><Bullet />Retainer-based development and enhancement support</li>
                  <li className="flex items-start"><Bullet />Managed infrastructure and application monitoring</li>
                  <li className="flex items-start"><Bullet />Quarterly technology review sessions with client stakeholders</li>
                  <li className="flex items-start"><Bullet />Priority access for future engagements</li>
                </ul>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ================= COMMUNICATION STANDARD ================= */}
      <section className="py-24 px-6 relative z-10 bg-[#0c3a2c] mt-12 border-t border-[#207a61]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} variants={fadeUp}>
            <h2 className="text-3xl md:text-4xl font-serif mb-8 text-white">Our Communication Standard</h2>
            <p className="text-[#a8d5c4] text-lg md:text-xl leading-relaxed font-light">
              We are proactive communicators. When a problem surfaces, we surface it early - not at the deadline. You will always have a named point of contact, a clear escalation path, and weekly written status updates as standard on every active engagement. We believe the best client relationships are built on honesty, not just deliverables.
            </p>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default HowWeWork;