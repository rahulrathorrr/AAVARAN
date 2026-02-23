import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const Bullet = () => <span className="text-[#54a48b] mr-3 font-bold select-none">–</span>;

  return (
    <div className="bg-[#114B3A] text-white min-h-screen pt-32 pb-24 font-sans overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-16 border-b border-[#207a61] pb-8">
          <h1 className="text-4xl md:text-5xl font-serif mb-6 text-white uppercase tracking-wide">
            Privacy Policy
          </h1>
          <p className="text-[#88bba6] text-sm tracking-wider uppercase font-medium">
            Effective Date: [To be set at launch] <span className="mx-3">|</span> Last Reviewed: [Date]
          </p>
        </motion.div>

        {/* Content */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="space-y-12 text-[#a8d5c4] font-light leading-relaxed">
          
          <section>
            <h2 className="text-2xl font-serif text-white mb-4">Introduction</h2>
            <p>Aavaran Technologies LLP (‘Aavaran’, ‘we’, ‘our’, or ‘us’) is committed to handling personal information responsibly. This Privacy Policy sets out what personal data we collect through our website (aavarandigital.in) and through our service engagements, how that data is used, who it may be shared with, and what rights you have. We encourage you to read this Policy carefully. Your continued use of our website constitutes acceptance of the practices described below.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">1. Data We Collect</h2>
            
            <h3 className="text-lg font-bold text-white mb-3 mt-6">1.1 Data You Provide</h3>
            <p className="mb-4">When you interact with us through our website or through a business engagement, we may collect:</p>
            <ul className="space-y-2 mb-6 ml-4">
              <li className="flex items-start"><Bullet />Contact details: name, professional title, email address, phone number</li>
              <li className="flex items-start"><Bullet />Organization information: company name, role, and industry</li>
              <li className="flex items-start"><Bullet />Project or inquiry details submitted through our contact form</li>
              <li className="flex items-start"><Bullet />Application materials for career inquiries (resume, cover note, work samples)</li>
              <li className="flex items-start"><Bullet />Communication records: emails, meeting notes, and written correspondence</li>
            </ul>

            <h3 className="text-lg font-bold text-white mb-3 mt-6">1.2 Data We Collect Automatically</h3>
            <p className="mb-4">When you visit aavarandigital.in, our systems and analytics tools collect technical data including:</p>
            <ul className="space-y-2 mb-6 ml-4">
              <li className="flex items-start"><Bullet />IP address and approximate geographic region</li>
              <li className="flex items-start"><Bullet />Device type, operating system, and browser</li>
              <li className="flex items-start"><Bullet />Pages visited, time spent, and navigation sequence</li>
              <li className="flex items-start"><Bullet />Referral source and search terms where available</li>
              <li className="flex items-start"><Bullet />Cookie identifiers and session data</li>
            </ul>

            <h3 className="text-lg font-bold text-white mb-3 mt-6">1.3 Client Project Data</h3>
            <p>In delivering IT services, we may process data belonging to our clients or their end users. In such cases Aavaran acts as a data processor under instructions from the client (the data controller). Processing of this data is governed by the terms of the applicable Data Processing Agreement and is strictly limited to the purposes of service delivery.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">2. Legal Framework</h2>
            <p>Aavaran operates in accordance with applicable Indian data protection legislation, including the Information Technology Act, 2000, the IT (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and the Digital Personal Data Protection Act, 2023 (DPDPA), as applicable to our activities. We process personal data on the basis of consent, contractual necessity, legitimate business interest, or legal obligation, as appropriate to each processing activity.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">3. Purpose of Processing</h2>
            <p className="mb-4">We use personal data for the following purposes:</p>
            <ul className="space-y-2 ml-4">
              <li className="flex items-start"><Bullet />To respond to inquiries and engage with prospective clients</li>
              <li className="flex items-start"><Bullet />To deliver IT services under executed client agreements</li>
              <li className="flex items-start"><Bullet />To manage billing, invoicing, and contractual correspondence</li>
              <li className="flex items-start"><Bullet />To communicate service updates and project-related information to clients</li>
              <li className="flex items-start"><Bullet />To send marketing communications where you have opted in or where otherwise lawfully permitted</li>
              <li className="flex items-start"><Bullet />To analyze website usage and improve our content and user experience</li>
              <li className="flex items-start"><Bullet />To detect, investigate, and respond to security incidents or fraudulent activity</li>
              <li className="flex items-start"><Bullet />To comply with applicable legal and regulatory obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">4. Sharing Personal Data</h2>
            <p className="mb-4">Aavaran does not sell, rent, or trade personal data. We share data only in the following limited circumstances:</p>
            <ul className="space-y-2 ml-4">
              <li className="flex items-start"><Bullet />Sub-processors: Third-party service providers assisting our operations (cloud hosting, email delivery, CRM, project management tools), each bound by contractual data protection requirements.</li>
              <li className="flex items-start"><Bullet />Professional advisors: Lawyers, accountants, and auditors operating under professional confidentiality obligations.</li>
              <li className="flex items-start"><Bullet />Regulatory and legal authorities: Where required by applicable law, court order, or regulatory direction.</li>
              <li className="flex items-start"><Bullet />Corporate transactions: In the event of a merger, acquisition, or restructuring, with prior notice provided to affected individuals where required by law.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">5. Security Measures</h2>
            <p>We maintain technical and organizational measures designed to protect personal data from unauthorized access, disclosure, alteration, or destruction. These include encrypted data transmission (TLS/SSL), access controls with least-privilege principles, regular security assessments, and staff awareness on data handling obligations. No electronic system can be guaranteed to be completely secure, and users should exercise appropriate caution in their own online practices.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">6. Cookies</h2>
            <p className="mb-4">Our website uses cookies to function and to analyze usage. We use three categories:</p>
            <ul className="space-y-2 mb-4 ml-4">
              <li className="flex items-start"><Bullet />Essential cookies: Required for basic site functionality including forms and session management. These cannot be disabled without affecting site operation.</li>
              <li className="flex items-start"><Bullet />Analytics cookies: Help us understand how visitors use the site (pages viewed, session length, navigation paths). Data is aggregated and not used to identify individuals.</li>
              <li className="flex items-start"><Bullet />Preference cookies: Store user preferences such as language or display settings.</li>
            </ul>
            <p>You can manage cookie settings through your browser. Blocking essential cookies may affect website functionality. We do not use cookies for advertising or tracking across third-party websites.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">7. Retention</h2>
            <p>Inquiry data from website forms is retained for up to 24 months from the date of last contact unless a service engagement commences, in which case retention follows the terms of the applicable service agreement and applicable accounting retention requirements. Career application data is retained for six months following the conclusion of a recruitment process unless the applicant consents to a longer period. You may request deletion of your data at any time, subject to legal retention requirements.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">8. Your Rights</h2>
            <p className="mb-4">Subject to applicable law, you have the right to:</p>
            <ul className="space-y-2 mb-4 ml-4">
              <li className="flex items-start"><Bullet />Request access to personal data we hold about you</li>
              <li className="flex items-start"><Bullet />Correct inaccurate or outdated data</li>
              <li className="flex items-start"><Bullet />Request erasure of your data (subject to legal retention obligations)</li>
              <li className="flex items-start"><Bullet />Withdraw consent where consent is the processing basis</li>
              <li className="flex items-start"><Bullet />Raise a grievance with the Data Protection Board of India once operational, or with any other applicable supervisory authority</li>
            </ul>
            <p>To exercise any of these rights, contact us at <a href="mailto:hello@aavarandigital.in" className="text-white hover:text-[#54a48b] transition-colors underline">hello@aavarandigital.in</a>. We will respond within the timeframe required by applicable law.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">9. Links to External Websites</h2>
            <p>This website may contain links to third-party websites for reference purposes. Aavaran is not responsible for the content or privacy practices of those websites. We recommend reviewing the privacy policy of any external site before sharing personal information.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">10. Policy Updates</h2>
            <p>This Policy may be updated to reflect changes in our practices or applicable law. Updates will be published on this page with a revised effective date. For material changes, we will provide additional notice as appropriate. Continued use of the website following an update constitutes acceptance of the revised Policy.</p>
          </section>

          <section className="bg-[#0c3a2c] p-8 rounded-2xl border border-[#207a61] mt-12">
            <h2 className="text-2xl font-serif text-white mb-4">11. Privacy Contact</h2>
            <p className="font-bold text-white mb-2">Aavaran Technologies LLP</p>
            <p className="mb-4">801, Odyssey IT Park, Road No. 09, Wagle Estate, Wagle I.E., Thane, Maharashtra – 400604, India</p>
            <p>
              <span className="text-[#54a48b] font-bold mr-2">Email:</span> 
              <a href="mailto:hello@aavarandigital.in" className="text-white hover:text-[#54a48b] transition-colors">hello@aavarandigital.in</a>
            </p>
            <p>
              <span className="text-[#54a48b] font-bold mr-2">Website:</span> 
              <a href="https://www.aavarandigital.in" target="_blank" rel="noreferrer" className="text-white hover:text-[#54a48b] transition-colors">www.aavarandigital.in</a>
            </p>
          </section>

        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;