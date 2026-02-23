import React from 'react';
import { motion } from 'framer-motion';

const Careers = () => {
  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  // Custom Bullet Component
  const Bullet = () => <span className="text-[#54a48b] mr-3 font-bold select-none">–</span>;

  return (
    <div className="bg-[#114B3A] text-white min-h-screen pt-32 pb-24 font-sans overflow-hidden relative">
      
      {/* Global Blended Background Image - Collaborative/Office vibe */}
      <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop')", backgroundSize: 'cover', backgroundAttachment: 'fixed', backgroundPosition: 'center' }} />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#114B3A] via-transparent to-[#114B3A]" />

      {/* ================= PAGE HEADER ================= */}
      <section className="px-6 max-w-7xl mx-auto relative z-10 mb-20">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="md:w-3/4 lg:w-2/3">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif mb-8 text-white uppercase tracking-wide">
            Careers
          </h1>
          <p className="text-[#a8d5c4] text-xl md:text-2xl leading-relaxed font-light">
            Aavaran is assembling a team of professionals who care about the quality of their craft and the outcomes they produce for clients. If rigour, directness, and ownership appeal to you, you are likely a good fit for how we work.
          </p>
        </motion.div>
      </section>

      {/* ================= LIFE AT AAVARAN ================= */}
      <section className="px-6 max-w-7xl mx-auto relative z-10 mb-24">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeUp} className="mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-white border-b border-[#207a61] pb-4 inline-block">Life at Aavaran</h2>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.05 }} variants={staggerContainer} className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
          
          {/* Our Environment */}
          <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 md:p-10 rounded-[2rem] border border-[#207a61] shadow-xl">
            <h3 className="text-2xl font-bold mb-6 text-white">Our Environment</h3>
            <p className="text-[#a8d5c4] mb-6 font-light leading-relaxed">
              We are a startup building our reputation on the quality of our work. Our internal culture reflects that: we favour intellectual honesty, clear communication, and collective responsibility for outcomes. Everyone on the team has context on what clients need and why - and that context shapes how decisions are made at every level.
            </p>
            <p className="text-[#a8d5c4] font-light leading-relaxed">
              We are based at Odyssey IT Park in Wagle Estate, Thane - well-connected by road and rail and situated in one of Maharashtra's established IT business zones. Flexible and hybrid working arrangements are supported for eligible roles.
            </p>
          </motion.div>

          {/* How We Develop People */}
          <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 md:p-10 rounded-[2rem] border border-[#207a61] shadow-xl">
            <h3 className="text-2xl font-bold mb-6 text-white">How We Develop People</h3>
            <p className="text-[#a8d5c4] font-light leading-relaxed">
              Technology evolves quickly and we invest in keeping pace. Aavaran supports professional development through access to structured learning platforms, conference and event attendance, internal knowledge-sharing sessions, and time set aside specifically for exploring new tools and frameworks. Our intent is to grow people into broader responsibility - not to keep them narrowly defined.
            </p>
          </motion.div>
        </motion.div>

        {/* Compensation & Benefits */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeUp} className="bg-[#0c3a2c] p-8 md:p-10 rounded-[2rem] border border-[#207a61] shadow-xl lg:w-3/4">
          <h3 className="text-2xl font-bold mb-6 text-white">Compensation & Benefits</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-[#e2f1ec] font-light">
            <li className="flex items-start"><Bullet />Competitive compensation structured against industry benchmarks</li>
            <li className="flex items-start"><Bullet />Performance-linked variable component for eligible roles</li>
            <li className="flex items-start"><Bullet />Annual professional development budget for certifications, courses, and events</li>
            <li className="flex items-start"><Bullet />Paid leave policy designed for genuine recovery, not just compliance</li>
            <li className="flex items-start"><Bullet />Group health insurance for all employees</li>
            <li className="flex items-start"><Bullet />Direct access to leadership and transparent decision-making</li>
          </ul>
        </motion.div>
      </section>

      {/* ================= CURRENT & UPCOMING OPENINGS ================= */}
      <section className="px-6 max-w-7xl mx-auto relative z-10 mb-24 border-t border-[#207a61] pt-20">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeUp} className="mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-white border-b border-[#207a61] pb-4 inline-block">Current & Upcoming Openings</h2>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.05 }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Role 1 */}
          <motion.div variants={fadeUp} className="bg-[#114B3A] p-8 rounded-3xl border border-[#207a61] hover:-translate-y-2 transition-transform duration-300 shadow-lg flex flex-col">
            <h3 className="text-2xl font-bold mb-4 text-white">Full Stack Software Engineer</h3>
            <p className="text-[#a8d5c4] font-light leading-relaxed mb-6">
              We are looking for engineers comfortable across the stack who take ownership of outcomes rather than just tickets. You will work on client-facing systems and internal tooling, contributing to architecture discussions, code review, and technical documentation.
            </p>
            <ul className="space-y-3 text-[#e2f1ec] font-light mt-auto">
              <li className="flex items-start"><Bullet />2+ years of professional software development experience</li>
              <li className="flex items-start"><Bullet />Strong proficiency in a modern frontend framework (React preferred)</li>
              <li className="flex items-start"><Bullet />Solid backend experience in Node.js, Python, Java, or Go</li>
              <li className="flex items-start"><Bullet />Working knowledge of relational and non-relational databases</li>
              <li className="flex items-start"><Bullet />Cloud environment exposure and containerization familiarity is an advantage</li>
            </ul>
          </motion.div>

          {/* Role 2 */}
          <motion.div variants={fadeUp} className="bg-[#114B3A] p-8 rounded-3xl border border-[#207a61] hover:-translate-y-2 transition-transform duration-300 shadow-lg flex flex-col">
            <h3 className="text-2xl font-bold mb-4 text-white">Cloud & Infrastructure Engineer</h3>
            <p className="text-[#a8d5c4] font-light leading-relaxed mb-6">
              Design, implement, and manage cloud infrastructure for Aavaran's client engagements. This role suits someone equally comfortable writing infrastructure code and discussing architecture trade-offs in a client meeting.
            </p>
            <ul className="space-y-3 text-[#e2f1ec] font-light mt-auto">
              <li className="flex items-start"><Bullet />2+ years in a cloud infrastructure or DevOps role</li>
              <li className="flex items-start"><Bullet />Hands-on experience with at least one major cloud platform</li>
              <li className="flex items-start"><Bullet />Proficiency in Infrastructure-as-Code tools (Terraform preferred)</li>
              <li className="flex items-start"><Bullet />CI/CD pipeline experience and container orchestration knowledge</li>
              <li className="flex items-start"><Bullet />Strong operational troubleshooting and monitoring skills</li>
            </ul>
          </motion.div>

          {/* Role 3 */}
          <motion.div variants={fadeUp} className="bg-[#114B3A] p-8 rounded-3xl border border-[#207a61] hover:-translate-y-2 transition-transform duration-300 shadow-lg flex flex-col">
            <h3 className="text-2xl font-bold mb-4 text-white">Technology Consultant</h3>
            <p className="text-[#a8d5c4] font-light leading-relaxed mb-6">
              Work alongside clients' leadership teams to understand technology challenges and develop practical transformation strategies. A client-facing role that requires both technical awareness and strong communication skills.
            </p>
            <ul className="space-y-3 text-[#e2f1ec] font-light mt-auto">
              <li className="flex items-start"><Bullet />3+ years in IT consulting, technology advisory, or a hybrid business-tech function</li>
              <li className="flex items-start"><Bullet />Ability to communicate complex technology concepts to non-technical decision-makers</li>
              <li className="flex items-start"><Bullet />Experience facilitating workshops and writing strategy documentation</li>
              <li className="flex items-start"><Bullet />Domain exposure to at least one sector we serve is preferred</li>
            </ul>
          </motion.div>

          {/* Role 4 */}
          <motion.div variants={fadeUp} className="bg-[#114B3A] p-8 rounded-3xl border border-[#207a61] hover:-translate-y-2 transition-transform duration-300 shadow-lg flex flex-col">
            <h3 className="text-2xl font-bold mb-4 text-white">Business Development Associate</h3>
            <p className="text-[#a8d5c4] font-light leading-relaxed mb-6">
              Support Aavaran's market development in the Thane and Mumbai region. You will identify and qualify leads, support proposal development, and build relationships with prospective clients across our target segments.
            </p>
            <ul className="space-y-3 text-[#e2f1ec] font-light mt-auto">
              <li className="flex items-start"><Bullet />2+ years in B2B sales or business development in an IT services context</li>
              <li className="flex items-start"><Bullet />Excellent written and verbal communication in English and Hindi</li>
              <li className="flex items-start"><Bullet />Familiarity with the IT services landscape and consultative selling</li>
              <li className="flex items-start"><Bullet />Organized, self-directed, and comfortable managing a pipeline</li>
            </ul>
          </motion.div>

        </motion.div>
      </section>

      {/* ================= APPLICATION PROCESS ================= */}
      <section className="px-6 py-12 max-w-4xl mx-auto relative z-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} variants={fadeUp} className="bg-gradient-to-br from-[#165a46] to-[#0c3a2c] p-10 md:p-14 rounded-[2.5rem] border border-[#54a48b] shadow-2xl text-center">
          <h2 className="text-3xl font-serif mb-6 text-white">Application Process</h2>
          
          <p className="text-[#a8d5c4] text-lg font-light mb-2">Send your resume and a short note on why you are interested in Aavaran to:</p>
          <a href="mailto:careers@aavarandigital.in" className="text-2xl md:text-3xl font-bold text-white hover:text-[#54a48b] transition-colors duration-300 block mb-6">
            careers@aavarandigital.in
          </a>
          
          <div className="bg-[#114B3A] inline-block px-6 py-3 rounded-xl border border-[#207a61] mb-8">
            <p className="text-[#e2f1ec] font-medium tracking-wide">Subject format: <span className="text-white font-bold">[Role] - Your Name</span></p>
          </div>

          <p className="text-[#a8d5c4] font-light leading-relaxed mb-8 max-w-2xl mx-auto">
            We review every application personally. If there is a genuine match, we will reach out within five to seven business days to schedule an initial conversation. We do not use automated screening to filter applicants.
          </p>

          <hr className="border-[#207a61] mb-8 w-1/2 mx-auto" />

          <p className="text-[#88bba6] text-sm font-light leading-relaxed max-w-xl mx-auto">
            Aavaran Technologies LLP is an equal opportunity employer. We evaluate candidates solely on their professional ability, character, and potential.
          </p>
        </motion.div>
      </section>

    </div>
  );
};

export default Careers;