import React from 'react';
import { motion } from 'framer-motion';

const Insights = () => {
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
      
      {/* Global Blended Background Image - Abstract Data/Tech */}
      <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop')", backgroundSize: 'cover', backgroundAttachment: 'fixed', backgroundPosition: 'center' }} />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#114B3A] via-transparent to-[#114B3A]" />

      {/* ================= PAGE HEADER ================= */}
      <section className="px-6 max-w-7xl mx-auto relative z-10 mb-20">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="md:w-3/4 lg:w-2/3">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif mb-8 text-white uppercase tracking-wide">
            Insights & Case Studies
          </h1>
          <p className="text-[#a8d5c4] text-xl md:text-2xl leading-relaxed font-light">
            This section presents illustrative engagement scenarios that reflect the types of challenges Aavaran is equipped to solve, alongside thought leadership from our technology and consulting practices. As a newly launched startup, these scenarios draw on the cumulative experience of our founding partners and advisory network, delivered through the Aavaran methodology.
          </p>
        </motion.div>
      </section>

      {/* ================= ENGAGEMENT SCENARIOS ================= */}
      <section className="px-6 max-w-7xl mx-auto relative z-10 mb-32">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeUp} className="mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-white border-b border-[#207a61] pb-4 inline-block">Engagement Scenarios</h2>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.05 }} variants={staggerContainer} className="space-y-12">
          
          {/* Scenario A */}
          <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 md:p-10 rounded-[2rem] border border-[#207a61] shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <h3 className="text-2xl md:text-3xl font-serif mb-6 text-white text-[#54a48b]">Scenario A - Re-architecting a Monolith Under Live Traffic</h3>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-3">
                <span className="text-sm font-bold tracking-widest uppercase text-[#54a48b] block mb-2">Organization Type:</span>
                <p className="text-[#e2f1ec] font-light">Mid-size logistics platform operator, Maharashtra</p>
              </div>
              <div className="md:col-span-9 space-y-6">
                <div>
                  <span className="text-sm font-bold tracking-widest uppercase text-[#54a48b] block mb-2">Situation:</span>
                  <p className="text-[#a8d5c4] font-light leading-relaxed">The company's core operations system had been built on a single-server PHP application over several years. As transaction volumes grew, the system exhibited performance degradation, could not support required third-party integrations, and had accumulated technical debt that made every new feature disproportionately expensive to build.</p>
                </div>
                <div>
                  <span className="text-sm font-bold tracking-widest uppercase text-[#54a48b] block mb-2">Approach:</span>
                  <p className="text-[#a8d5c4] font-light leading-relaxed">Conducted a full architecture audit followed by a phased decomposition plan that allowed the team to migrate individual functional modules to a service-based architecture while keeping the production system live throughout. Implemented an API gateway layer enabling integrations with GPS tracking providers, ERP systems, and logistics partner portals.</p>
                </div>
                <div className="bg-[#114B3A] p-5 rounded-xl border border-[#207a61]">
                  <span className="text-sm font-bold tracking-widest uppercase text-[#54a48b] block mb-2">Outcome Profile:</span>
                  <p className="text-white font-light leading-relaxed">Reduced per-deployment cycle time, improved system response times under peak load, and a modular architecture that supports future integrations without requiring broad codebase changes.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Scenario B */}
          <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 md:p-10 rounded-[2rem] border border-[#207a61] shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <h3 className="text-2xl md:text-3xl font-serif mb-6 text-white text-[#54a48b]">Scenario B - Engineering a B2B SaaS Product from Zero</h3>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-3">
                <span className="text-sm font-bold tracking-widest uppercase text-[#54a48b] block mb-2">Organization Type:</span>
                <p className="text-[#e2f1ec] font-light">Domain-expert startup entering the HR compliance software market</p>
              </div>
              <div className="md:col-span-9 space-y-6">
                <div>
                  <span className="text-sm font-bold tracking-widest uppercase text-[#54a48b] block mb-2">Situation:</span>
                  <p className="text-[#a8d5c4] font-light leading-relaxed">A founding team with deep knowledge of Indian labour law compliance had a clear product vision but no internal engineering capability. They needed an end-to-end technology partner to take their product from concept to a launch-ready system on an aggressive timeline.</p>
                </div>
                <div>
                  <span className="text-sm font-bold tracking-widest uppercase text-[#54a48b] block mb-2">Approach:</span>
                  <p className="text-[#a8d5c4] font-light leading-relaxed">Engaged as the complete product engineering partner: product design, frontend, backend, infrastructure, and CI/CD pipeline. Prioritized production-readiness practices from the outset - not as a second-phase consideration - to ensure the system could handle beta users immediately on launch.</p>
                </div>
                <div className="bg-[#114B3A] p-5 rounded-xl border border-[#207a61]">
                  <span className="text-sm font-bold tracking-widest uppercase text-[#54a48b] block mb-2">Outcome Profile:</span>
                  <p className="text-white font-light leading-relaxed">Product delivered within the target window with a stable, well-documented codebase. The founding team gained a system they could confidently hand off to an in-house team as they scaled.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Scenario C */}
          <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 md:p-10 rounded-[2rem] border border-[#207a61] shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <h3 className="text-2xl md:text-3xl font-serif mb-6 text-white text-[#54a48b]">Scenario C - Cloud Migration for a Data-Sensitive Application</h3>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-3">
                <span className="text-sm font-bold tracking-widest uppercase text-[#54a48b] block mb-2">Organization Type:</span>
                <p className="text-[#e2f1ec] font-light">Healthcare analytics company, Mumbai region</p>
              </div>
              <div className="md:col-span-9 space-y-6">
                <div>
                  <span className="text-sm font-bold tracking-widest uppercase text-[#54a48b] block mb-2">Situation:</span>
                  <p className="text-[#a8d5c4] font-light leading-relaxed">On-premise infrastructure was creating bottlenecks during peak data processing periods, and disaster recovery capabilities were inadequate for the sensitivity of patient-related data being handled. The organization needed to move to cloud infrastructure without disrupting ongoing operations.</p>
                </div>
                <div>
                  <span className="text-sm font-bold tracking-widest uppercase text-[#54a48b] block mb-2">Approach:</span>
                  <p className="text-[#a8d5c4] font-light leading-relaxed">Performed a detailed migration readiness assessment. Designed a cloud-native target architecture. Implemented all infrastructure via Infrastructure-as-Code to ensure reproducibility and documentation. Established automated backup and recovery workflows and delivered a documented disaster recovery plan with validated recovery time objectives.</p>
                </div>
                <div className="bg-[#114B3A] p-5 rounded-xl border border-[#207a61]">
                  <span className="text-sm font-bold tracking-widest uppercase text-[#54a48b] block mb-2">Outcome Profile:</span>
                  <p className="text-white font-light leading-relaxed">Significantly improved processing throughput, reduced infrastructure management overhead, and a demonstrably compliant DR capability.</p>
                </div>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </section>

      {/* ================= TECHNOLOGY PERSPECTIVES ================= */}
      <section className="py-20 border-t border-[#207a61] bg-[#0c3a2c]">
        <div className="px-6 max-w-7xl mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeUp} className="mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-white border-b border-[#207a61] pb-4 inline-block">Technology Perspectives</h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.05 }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Perspective 1 */}
            <motion.div variants={fadeUp} className="bg-[#114B3A] p-8 rounded-3xl border border-[#207a61] flex flex-col h-full hover:-translate-y-2 transition-transform duration-300">
              <h3 className="text-xl font-bold mb-4 text-white leading-snug">Why Architecture Decisions Made at MVP Stage Have Long-Term Consequences</h3>
              <p className="text-[#a8d5c4] font-light leading-relaxed flex-grow">
                The pressure to ship fast in early-stage product development is real and legitimate. Speed is often survival. But certain architectural decisions made at MVP stage - database schema choices, monolith vs. service boundaries, authentication design, API contract structure - are disproportionately expensive to reverse later. Organizations that think one stage ahead during early development consistently outperform those that treat all technical debt as deferred problems. The goal is not to over-engineer the MVP; it is to avoid the specific decisions that compound painfully with scale.
              </p>
            </motion.div>

            {/* Perspective 2 */}
            <motion.div variants={fadeUp} className="bg-[#114B3A] p-8 rounded-3xl border border-[#207a61] flex flex-col h-full hover:-translate-y-2 transition-transform duration-300">
              <h3 className="text-xl font-bold mb-4 text-white leading-snug">The Cloud Cost Problem That Most Indian SMEs Do Not Anticipate</h3>
              <p className="text-[#a8d5c4] font-light leading-relaxed flex-grow">
                Cloud infrastructure delivers real value, but cloud costs can grow faster than expected if environments are not actively managed. The organizations that control this best are those that treat cost as a first-class engineering concern from the start - instrumenting cost visibility, setting budgets per environment, rightsizing proactively, and reserving compute for predictable workloads. The alternative - discovering a large cloud bill after the fact - is a painful and avoidable experience that many teams encounter once and never repeat.
              </p>
            </motion.div>

            {/* Perspective 3 */}
            <motion.div variants={fadeUp} className="bg-[#114B3A] p-8 rounded-3xl border border-[#207a61] flex flex-col h-full hover:-translate-y-2 transition-transform duration-300">
              <h3 className="text-xl font-bold mb-4 text-white leading-snug">Security Posture as a Business Signal</h3>
              <p className="text-[#a8d5c4] font-light leading-relaxed flex-grow">
                For B2B technology businesses, security posture is increasingly a commercial issue, not just a technical one. Larger clients and procurement teams are requiring SOC 2 attestations, vendor security questionnaires, and evidence of data handling practices as standard conditions of onboarding. Startups that invest in building a defensible, documented security posture early are removing friction from their own sales cycles. The return on early security investment is often measured in deals closed as much as in incidents avoided.
              </p>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* ================= RESOURCES / SUBSCRIBE CTA ================= */}
      <section className="px-6 py-24 max-w-4xl mx-auto relative z-10 text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} variants={fadeUp} className="bg-[#165a46] p-10 md:p-14 rounded-[2.5rem] border border-[#207a61] shadow-2xl">
          <h2 className="text-3xl font-serif mb-6 text-white">Resources</h2>
          <p className="text-[#a8d5c4] text-lg leading-relaxed font-light mb-8">
            The Aavaran Insights library covers engineering best practices, cloud strategy, cybersecurity fundamentals, and technology leadership topics relevant to Indian organizations. New content is published regularly.
          </p>
          <p className="text-white text-lg font-medium">
            Subscribe at <a href="https://aavarandigital.in/insights" className="text-[#54a48b] hover:text-white transition-colors duration-300 underline underline-offset-4 decoration-[#207a61]">aavarandigital.in/insights</a> to receive new articles directly in your inbox.
          </p>
        </motion.div>
      </section>

    </div>
  );
};

export default Insights;