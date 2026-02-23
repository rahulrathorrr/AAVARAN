import React from 'react';
import { motion } from 'framer-motion';

const Industries = () => {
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
      
      {/* Global Blended Background Image */}
      <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')", backgroundSize: 'cover', backgroundAttachment: 'fixed', backgroundPosition: 'center' }} />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#114B3A] via-transparent to-[#114B3A]" />

      {/* ================= PAGE HEADER ================= */}
      <section className="px-6 max-w-7xl mx-auto relative z-10 mb-20">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="md:w-3/4 lg:w-2/3">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif mb-8 text-white uppercase tracking-wide">
            Industries
          </h1>
          <p className="text-[#a8d5c4] text-xl md:text-2xl leading-relaxed font-light">
            Technology is universal; its application is always contextual. Aavaran brings sector awareness to every engagement - understanding the regulatory environment, operational realities, and technology maturity of the industries we serve, so that solutions fit the actual world our clients operate in.
          </p>
        </motion.div>
      </section>

      {/* ================= INDUSTRIES GRID ================= */}
      <section className="px-6 max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, amount: 0.05 }} 
          variants={staggerContainer} 
          className="grid grid-cols-1 lg:grid-cols-2 gap-10"
        >
          
          {/* 1. Financial Services & Fintech */}
          <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 md:p-10 rounded-[2rem] border border-[#207a61] shadow-xl hover:-translate-y-2 transition-transform duration-500">
            <h2 className="text-2xl md:text-3xl font-serif mb-6 text-white">Financial Services & Fintech</h2>
            <p className="text-[#a8d5c4] mb-6 font-light leading-relaxed">
              India's financial sector is experiencing a period of rapid digital evolution. From NBFCs modernizing loan origination to fintech companies building payment infrastructure, Aavaran delivers technology built with the compliance rigour, security depth, and reliability that financial operations demand.
            </p>
            <ul className="space-y-3 text-[#e2f1ec] font-light">
              <li className="flex items-start"><Bullet />Lending and credit platform development</li>
              <li className="flex items-start"><Bullet />Payment gateway and UPI API integration</li>
              <li className="flex items-start"><Bullet />KYC and AML process automation</li>
              <li className="flex items-start"><Bullet />Regulatory reporting and audit trail systems</li>
              <li className="flex items-start"><Bullet />Fraud detection and anomaly monitoring integration</li>
              <li className="flex items-start"><Bullet />Mobile-first financial product interface design</li>
            </ul>
          </motion.div>

          {/* 2. Healthcare & Life Sciences */}
          <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 md:p-10 rounded-[2rem] border border-[#207a61] shadow-xl hover:-translate-y-2 transition-transform duration-500">
            <h2 className="text-2xl md:text-3xl font-serif mb-6 text-white">Healthcare & Life Sciences</h2>
            <p className="text-[#a8d5c4] mb-6 font-light leading-relaxed">
              Digital health is reshaping clinical workflows, patient experience, and pharmaceutical operations. We build healthcare technology with sensitivity to data privacy requirements, interoperability standards, and the complexity of clinical settings.
            </p>
            <ul className="space-y-3 text-[#e2f1ec] font-light">
              <li className="flex items-start"><Bullet />Hospital Information System module development and integration</li>
              <li className="flex items-start"><Bullet />Telemedicine and remote consultation platforms</li>
              <li className="flex items-start"><Bullet />Electronic Health Record systems</li>
              <li className="flex items-start"><Bullet />Pharmacy and clinical inventory management</li>
              <li className="flex items-start"><Bullet />ABDM and health data interoperability compliance</li>
              <li className="flex items-start"><Bullet />Patient engagement applications</li>
            </ul>
          </motion.div>

          {/* 3. Retail & E-Commerce */}
          <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 md:p-10 rounded-[2rem] border border-[#207a61] shadow-xl hover:-translate-y-2 transition-transform duration-500">
            <h2 className="text-2xl md:text-3xl font-serif mb-6 text-white">Retail & E-Commerce</h2>
            <p className="text-[#a8d5c4] mb-6 font-light leading-relaxed">
              Modern retail is omnichannel, data-intensive, and experience-led. We help retail and e-commerce businesses build the technology foundations needed to operate efficiently and compete effectively.
            </p>
            <ul className="space-y-3 text-[#e2f1ec] font-light">
              <li className="flex items-start"><Bullet />Custom e-commerce platform development and marketplace integration</li>
              <li className="flex items-start"><Bullet />Omnichannel inventory and order management systems</li>
              <li className="flex items-start"><Bullet />CRM and customer loyalty program development</li>
              <li className="flex items-start"><Bullet />Product recommendation and personalization engines</li>
              <li className="flex items-start"><Bullet />Merchandising and demand analytics</li>
            </ul>
          </motion.div>

          {/* 4. Manufacturing & Industrial */}
          <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 md:p-10 rounded-[2rem] border border-[#207a61] shadow-xl hover:-translate-y-2 transition-transform duration-500">
            <h2 className="text-2xl md:text-3xl font-serif mb-6 text-white">Manufacturing & Industrial</h2>
            <p className="text-[#a8d5c4] mb-6 font-light leading-relaxed">
              Indian manufacturers are increasingly adopting digital operations practices. We help manufacturing businesses connect their plant floor systems, digitize quality control, and gain real-time visibility into production.
            </p>
            <ul className="space-y-3 text-[#e2f1ec] font-light">
              <li className="flex items-start"><Bullet />ERP customization and system integration for manufacturing workflows</li>
              <li className="flex items-start"><Bullet />IoT device connectivity and sensor data pipelines</li>
              <li className="flex items-start"><Bullet />Predictive maintenance and equipment monitoring dashboards</li>
              <li className="flex items-start"><Bullet />Quality management and defect tracking systems</li>
              <li className="flex items-start"><Bullet />Vendor and supply chain management portals</li>
            </ul>
          </motion.div>

          {/* 5. Professional Services */}
          <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 md:p-10 rounded-[2rem] border border-[#207a61] shadow-xl hover:-translate-y-2 transition-transform duration-500">
            <h2 className="text-2xl md:text-3xl font-serif mb-6 text-white">Professional Services</h2>
            <p className="text-[#a8d5c4] mb-6 font-light leading-relaxed">
              Law practices, accounting firms, management consultancies, and HR advisory startups need technology that protects sensitive client data while enabling collaboration and service delivery efficiency.
            </p>
            <ul className="space-y-3 text-[#e2f1ec] font-light">
              <li className="flex items-start"><Bullet />Client portal and case management systems</li>
              <li className="flex items-start"><Bullet />Document management with version control and audit trails</li>
              <li className="flex items-start"><Bullet />Time tracking, billing, and invoicing platforms</li>
              <li className="flex items-start"><Bullet />Workflow automation for approvals and review cycles</li>
              <li className="flex items-start"><Bullet />Internal knowledge management systems</li>
            </ul>
          </motion.div>

          {/* 6. Education & EdTech */}
          <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 md:p-10 rounded-[2rem] border border-[#207a61] shadow-xl hover:-translate-y-2 transition-transform duration-500">
            <h2 className="text-2xl md:text-3xl font-serif mb-6 text-white">Education & EdTech</h2>
            <p className="text-[#a8d5c4] mb-6 font-light leading-relaxed">
              India's education sector is undergoing rapid digital acceleration across schools, higher education, and professional upskilling. We build robust, accessible EdTech platforms that serve a diverse learner base.
            </p>
            <ul className="space-y-3 text-[#e2f1ec] font-light">
              <li className="flex items-start"><Bullet />Learning Management System development and customization</li>
              <li className="flex items-start"><Bullet />Student information and academic management systems</li>
              <li className="flex items-start"><Bullet />Live and recorded course delivery infrastructure</li>
              <li className="flex items-start"><Bullet />Assessment and examination management platforms</li>
              <li className="flex items-start"><Bullet />Content marketplace and course monetization systems</li>
            </ul>
          </motion.div>

          {/* 7. Government & Public Sector */}
          <motion.div variants={fadeUp} className="bg-[#165a46]/80 backdrop-blur-sm p-8 md:p-10 rounded-[2rem] border border-[#207a61] shadow-xl hover:-translate-y-2 transition-transform duration-500 lg:col-span-2 lg:w-2/3 lg:mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif mb-6 text-white">Government & Public Sector</h2>
            <p className="text-[#a8d5c4] mb-6 font-light leading-relaxed">
              We support government bodies and public sector organizations in delivering digital public services that are accessible, reliable, and aligned with e-governance standards.
            </p>
            <ul className="space-y-3 text-[#e2f1ec] font-light">
              <li className="flex items-start"><Bullet />Citizen service portals and grievance management systems</li>
              <li className="flex items-start"><Bullet />Internal e-office workflow digitization</li>
              <li className="flex items-start"><Bullet />Public program data management and reporting dashboards</li>
              <li className="flex items-start"><Bullet />NIC and GIGW compliance for government-facing platforms</li>
            </ul>
          </motion.div>

        </motion.div>
      </section>

    </div>
  );
};

export default Industries;