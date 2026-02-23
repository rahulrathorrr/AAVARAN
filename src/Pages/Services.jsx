import React from 'react';
import { motion } from 'framer-motion';

const Services = () => {
  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  // Custom Bullet Component for consistent styling
  const Bullet = () => <span className="text-[#54a48b] mr-3 font-bold select-none">–</span>;

  return (
    <div className="bg-[#114B3A] text-white min-h-screen pt-32 pb-24 font-sans overflow-hidden">
      
      {/* ================= PAGE HEADER ================= */}
      <section className="px-6 max-w-7xl mx-auto relative z-10 mb-20">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="md:w-3/4 lg:w-2/3">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif mb-8 text-white">Services</h1>
          <p className="text-[#a8d5c4] text-xl md:text-2xl leading-relaxed font-light">
            Our service portfolio is structured to meet organizations at every stage of their technology journey. Each practice area below reflects a distinct set of capabilities, delivered by practitioners with direct domain experience.
          </p>
        </motion.div>
      </section>

      {/* ================= 1. Custom Software Development ================= */}
      <section className="relative py-20 border-t border-[#207a61]">
        {/* Blended Background Image */}
        <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop')", backgroundSize: 'cover', backgroundAttachment: 'fixed' }} />
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#114B3A] via-transparent to-[#114B3A]" />

        <div className="px-6 max-w-7xl mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeUp} className="mb-12">
            <h2 className="text-3xl md:text-4xl font-serif mb-6 text-white">1. Custom Software Development</h2>
            <p className="text-[#a8d5c4] text-lg leading-relaxed md:w-2/3">
              Off-the-shelf software rarely fits the precise way your business operates. Aavaran builds custom software tailored to your specific workflows, users, and scalability requirements across web, mobile, and business application domains.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Web App */}
            <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 rounded-3xl border border-[#207a61] shadow-xl">
              <h3 className="text-2xl font-bold mb-4 text-white">Web Application Development</h3>
              <p className="text-[#a8d5c4] mb-6 font-light">We engineer performant, scalable web applications for SaaS products, internal business tools, customer-facing portals, and B2B platforms. Our teams work across the full stack with modern frameworks and a focus on long-term maintainability.</p>
              <ul className="space-y-3 text-[#e2f1ec] font-light">
                <li className="flex"><Bullet />Responsive design integrated with development from the outset</li>
                <li className="flex"><Bullet />Single-page and progressive web application (PWA) architecture</li>
                <li className="flex"><Bullet />RESTful and GraphQL API design and development</li>
                <li className="flex"><Bullet />Microservices architecture and monolith decomposition</li>
                <li className="flex"><Bullet />Third-party platform and API integration</li>
              </ul>
            </motion.div>

            {/* Mobile App */}
            <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 rounded-3xl border border-[#207a61] shadow-xl">
              <h3 className="text-2xl font-bold mb-4 text-white">Mobile Application Development</h3>
              <p className="text-[#a8d5c4] mb-6 font-light">We deliver native and cross-platform mobile applications built with performance and user experience as the primary design constraints.</p>
              <ul className="space-y-3 text-[#e2f1ec] font-light">
                <li className="flex"><Bullet />Cross-platform development using React Native and Flutter</li>
                <li className="flex"><Bullet />Native Android (Kotlin) and iOS (Swift) where performance demands it</li>
                <li className="flex"><Bullet />Offline-first architecture with automatic synchronization</li>
                <li className="flex"><Bullet />App Store and Play Store deployment and compliance</li>
                <li className="flex"><Bullet />Payment gateway, notification, and mapping integrations</li>
              </ul>
            </motion.div>

            {/* Complex App */}
            <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 rounded-3xl border border-[#207a61] shadow-xl">
              <h3 className="text-2xl font-bold mb-4 text-white">Complex Application Engineering</h3>
              <p className="text-[#a8d5c4] mb-6 font-light">We design and build sophisticated, multi-stakeholder software systems including custom ERP modules, workflow automation platforms, HRMS solutions, and document management systems.</p>
              <ul className="space-y-3 text-[#e2f1ec] font-light">
                <li className="flex"><Bullet />System re-architecture and modernization of legacy applications</li>
                <li className="flex"><Bullet />System integration via event-driven design and message queues</li>
                <li className="flex"><Bullet />Multi-tenant and role-based access control architecture</li>
                <li className="flex"><Bullet />Compliance-aware data handling for regulated industries</li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= 2. Cloud Infrastructure & DevOps ================= */}
      <section className="py-20 border-t border-[#207a61] bg-[#0c3a2c]">
        <div className="px-6 max-w-7xl mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeUp} className="mb-12">
            <h2 className="text-3xl md:text-4xl font-serif mb-6 text-white">2. Cloud Infrastructure & DevOps</h2>
            <p className="text-[#a8d5c4] text-lg leading-relaxed md:w-2/3">
              We help organizations design, migrate, and manage cloud environments that are scalable, cost-efficient, and operationally robust.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div variants={fadeUp} className="bg-[#114B3A] p-8 rounded-3xl border border-[#207a61]">
              <h3 className="text-2xl font-bold mb-6 text-white">Cloud Architecture & Migration</h3>
              <ul className="space-y-4 text-[#e2f1ec] font-light">
                <li className="flex items-start"><Bullet />Infrastructure readiness assessment and migration strategy</li>
                <li className="flex items-start"><Bullet />Cloud-native architecture design using managed services and serverless patterns</li>
                <li className="flex items-start"><Bullet />Lift-and-shift, re-platform, and re-architect migration execution</li>
                <li className="flex items-start"><Bullet />Multi-cloud and hybrid cloud environment design</li>
                <li className="flex items-start"><Bullet />Infrastructure-as-Code (Terraform, CloudFormation) for reproducible environments</li>
              </ul>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-[#114B3A] p-8 rounded-3xl border border-[#207a61]">
              <h3 className="text-2xl font-bold mb-6 text-white">DevOps Engineering</h3>
              <ul className="space-y-4 text-[#e2f1ec] font-light">
                <li className="flex items-start"><Bullet />CI/CD pipeline design and implementation (GitHub Actions, GitLab CI, Jenkins)</li>
                <li className="flex items-start"><Bullet />Container orchestration with Kubernetes and Docker</li>
                <li className="flex items-start"><Bullet />Infrastructure monitoring, alerting, and incident response workflows</li>
                <li className="flex items-start"><Bullet />Cloud cost optimization audits and rightsizing recommendations</li>
                <li className="flex items-start"><Bullet />Disaster recovery and business continuity planning and testing</li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= 3. Cybersecurity Services ================= */}
      <section className="relative py-20 border-t border-[#207a61]">
        <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop')", backgroundSize: 'cover', backgroundAttachment: 'fixed' }} />
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#114B3A] via-transparent to-[#114B3A]" />

        <div className="px-6 max-w-7xl mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeUp} className="mb-12">
            <h2 className="text-3xl md:text-4xl font-serif mb-6 text-white">3. Cybersecurity Services</h2>
            <p className="text-[#a8d5c4] text-lg leading-relaxed md:w-2/3">
              Security is a foundational requirement, not an optional layer. We embed security thinking across our delivery work and offer dedicated security services for organizations seeking to assess and strengthen their posture.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 rounded-3xl border border-[#207a61]">
              <h3 className="text-2xl font-bold mb-6 text-white">Security Assessment</h3>
              <ul className="space-y-3 text-[#e2f1ec] font-light">
                <li className="flex items-start"><Bullet />Vulnerability assessment and penetration testing (VAPT) for web, mobile, and network environments</li>
                <li className="flex items-start"><Bullet />Static code security analysis and secure code review</li>
                <li className="flex items-start"><Bullet />Cloud configuration and infrastructure security review</li>
                <li className="flex items-start"><Bullet />Third-party and supply chain risk evaluation</li>
              </ul>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 rounded-3xl border border-[#207a61]">
              <h3 className="text-2xl font-bold mb-6 text-white">Compliance Advisory</h3>
              <ul className="space-y-3 text-[#e2f1ec] font-light">
                <li className="flex items-start"><Bullet />ISO 27001 readiness assessment and implementation roadmap</li>
                <li className="flex items-start"><Bullet />GDPR and Indian data protection law compliance support</li>
                <li className="flex items-start"><Bullet />SOC 2 Type I and Type II readiness consulting</li>
                <li className="flex items-start"><Bullet />Security policy drafting and employee awareness program design</li>
              </ul>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 rounded-3xl border border-[#207a61]">
              <h3 className="text-2xl font-bold mb-6 text-white">Managed Security Operations</h3>
              <ul className="space-y-3 text-[#e2f1ec] font-light">
                <li className="flex items-start"><Bullet />Continuous threat monitoring and detection</li>
                <li className="flex items-start"><Bullet />Incident response and post-incident analysis</li>
                <li className="flex items-start"><Bullet />Endpoint and network security management</li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= 4, 5, 6. Consulting, Data, IT Services ================= */}
      <section className="py-20 border-t border-[#207a61] bg-[#0c3a2c]">
        <div className="px-6 max-w-7xl mx-auto relative z-10 space-y-20">
          
          {/* Section 4 */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeUp} className="flex flex-col lg:flex-row gap-12">
            <div className="lg:w-1/3">
              <h2 className="text-3xl font-serif mb-6 text-white">4. IT Consulting & Digital Strategy</h2>
              <p className="text-[#a8d5c4] font-light leading-relaxed">Technology decisions made without strategic clarity are costly to reverse. Our consulting practice helps executive and technology teams develop clear-eyed roadmaps grounded in business reality.</p>
            </div>
            <div className="lg:w-2/3 bg-[#114B3A] p-8 rounded-3xl border border-[#207a61]">
              <ul className="space-y-4 text-[#e2f1ec] font-light grid grid-cols-1 md:grid-cols-2 gap-x-8">
                <li className="flex items-start"><Bullet />Digital transformation strategy and executive-level technology advisory</li>
                <li className="flex items-start"><Bullet />Technology stack evaluation, selection, and procurement support</li>
                <li className="flex items-start"><Bullet />IT governance design and operating model structuring</li>
                <li className="flex items-start"><Bullet />Build vs. buy vs. partner analysis and recommendation</li>
                <li className="flex items-start"><Bullet />CTO-as-a-service for growth-stage companies without a dedicated technical leader</li>
                <li className="flex items-start"><Bullet />Project rescue - assessment and recovery planning for troubled IT initiatives</li>
              </ul>
            </div>
          </motion.div>

          {/* Section 5 */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeUp} className="flex flex-col lg:flex-row gap-12">
            <div className="lg:w-1/3">
              <h2 className="text-3xl font-serif mb-6 text-white">5. Data Engineering & Analytics</h2>
              <p className="text-[#a8d5c4] font-light leading-relaxed">Data that cannot be reliably accessed, queried, and interpreted is not an asset. We design and build data infrastructure that transforms raw information into business intelligence.</p>
            </div>
            <div className="lg:w-2/3 bg-[#114B3A] p-8 rounded-3xl border border-[#207a61]">
              <ul className="space-y-4 text-[#e2f1ec] font-light grid grid-cols-1 md:grid-cols-2 gap-x-8">
                <li className="flex items-start"><Bullet />Data warehouse and data lake design and implementation</li>
                <li className="flex items-start"><Bullet />ETL and ELT pipeline engineering for structured and unstructured data</li>
                <li className="flex items-start"><Bullet />Business intelligence dashboards and self-service reporting platforms</li>
                <li className="flex items-start"><Bullet />Real-time analytics and event stream processing architecture</li>
                <li className="flex items-start"><Bullet />Data quality frameworks, governance, and cataloguing</li>
                <li className="flex items-start"><Bullet />Predictive analytics and machine learning model integration</li>
              </ul>
            </div>
          </motion.div>

          {/* Section 6 */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeUp} className="flex flex-col lg:flex-row gap-12">
            <div className="lg:w-1/3">
              <h2 className="text-3xl font-serif mb-6 text-white">6. Managed IT Services</h2>
              <p className="text-[#a8d5c4] font-light leading-relaxed">We provide ongoing operational support for organizations that require SLA-backed IT management without maintaining a large in-house team.</p>
            </div>
            <div className="lg:w-2/3 bg-[#114B3A] p-8 rounded-3xl border border-[#207a61]">
              <ul className="space-y-4 text-[#e2f1ec] font-light grid grid-cols-1 md:grid-cols-2 gap-x-8">
                <li className="flex items-start"><Bullet />Tiered helpdesk support (L1 / L2 / L3) for end users and infrastructure</li>
                <li className="flex items-start"><Bullet />Proactive infrastructure monitoring and alerting</li>
                <li className="flex items-start"><Bullet />Patch management and software update cycle management</li>
                <li className="flex items-start"><Bullet />Backup validation and recovery testing</li>
                <li className="flex items-start"><Bullet />Vendor management and technology procurement coordination</li>
                <li className="flex items-start"><Bullet />Monthly operational reporting and service review sessions</li>
              </ul>
            </div>
          </motion.div>

        </div>
      </section>

    </div>
  );
};

export default Services;