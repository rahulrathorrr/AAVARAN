    import React from 'react';
import { motion } from 'framer-motion';

const TermsOfService = () => {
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
            Terms of Service
          </h1>
          <p className="text-[#88bba6] text-sm tracking-wider uppercase font-medium">
            Effective Date: [To be set at launch] <span className="mx-3">|</span> Last Revised: [Date]
          </p>
        </motion.div>

        {/* Content */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="space-y-12 text-[#a8d5c4] font-light leading-relaxed">
          
          <section>
            <h2 className="text-2xl font-serif text-white mb-4">1. Agreement</h2>
            <p className="mb-4">These Terms of Service (‘Terms’) constitute a legally binding agreement between Aavaran Technologies LLP, a Limited Liability Partnership registered and operating in India (‘Aavaran’, ‘we’, ‘us’, or ‘our’), and the person or organization (‘you’ or ‘Client’) accessing this website (aavarandigital.in) or engaging Aavaran for IT services.</p>
            <p>By using this website or entering into a service engagement with Aavaran, you confirm that you have read and accepted these Terms. If you are acting on behalf of an organization, you represent that you hold the authority to bind that organization.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">2. Use of This Website</h2>
            <p className="mb-4">This website is made available for informational purposes. You agree to use it only in accordance with applicable law and these Terms. The following are expressly prohibited:</p>
            <ul className="space-y-2 ml-4">
              <li className="flex items-start"><Bullet />Submitting false, misleading, or malicious content through any website form or channel</li>
              <li className="flex items-start"><Bullet />Attempting to access backend systems or restricted areas of the website without authorization</li>
              <li className="flex items-start"><Bullet />Transmitting malicious code, viruses, or disruptive scripts through the website</li>
              <li className="flex items-start"><Bullet />Systematically harvesting or scraping website content without prior written consent from Aavaran</li>
              <li className="flex items-start"><Bullet />Using the website in a manner that violates any applicable law or third-party rights</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">3. Service Engagements</h2>
            <p>IT services provided by Aavaran to clients are governed by a written service agreement, which may take the form of a Master Services Agreement, Statement of Work, Service Order, or equivalent document. These Terms apply as a supplement to such agreements. Where a conflict exists between these Terms and a signed service agreement, the signed agreement takes precedence.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">4. Intellectual Property</h2>
            <p className="mb-4">All content on aavarandigital.in - including text, design, graphics, logos, and code - is the intellectual property of Aavaran Technologies LLP or is used with authorization. No content on this website may be reproduced, modified, distributed, or republished without our prior written consent.</p>
            <p>Intellectual property rights in deliverables produced under client engagements are governed by the relevant service agreement. In the absence of a contrary agreement, Aavaran retains ownership of pre-existing tools, frameworks, libraries, and methodologies incorporated into deliverables, with a perpetual license granted to the Client for use of the deliverable.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">5. Confidentiality</h2>
            <p>Any non-public information disclosed between Aavaran and a prospective or active client in the course of a project discussion or service engagement is to be treated as confidential by the receiving party. This obligation applies mutually and survives the conclusion of any engagement. Confidential information may not be disclosed to third parties without prior written consent, except as required by law or when disclosed to professional advisors under equivalent obligations of confidentiality.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">6. Fees & Payment</h2>
            <p className="mb-4">Commercial terms for specific engagements - including pricing, payment schedules, and milestone structures - are defined in the applicable service agreement. The following general terms apply:</p>
            <ul className="space-y-2 mb-4 ml-4">
              <li className="flex items-start"><Bullet />All invoices are issued in Indian Rupees (INR) and include applicable GST</li>
              <li className="flex items-start"><Bullet />Payment is due within the period specified on the invoice, typically 15 to 30 days from the invoice date</li>
              <li className="flex items-start"><Bullet />Delayed payment may attract interest as specified in the service agreement or under applicable law</li>
              <li className="flex items-start"><Bullet />Persistent non-payment may result in suspension of services following written notice</li>
            </ul>
            <p>All rates and quotations provided by Aavaran are exclusive of applicable taxes unless explicitly stated to the contrary.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">7. Representations & Warranties</h2>
            <p>Aavaran represents that it will deliver services with reasonable skill and care, using qualified personnel. However, this website and its contents are provided on an ‘as is’ basis. We make no warranties - express or implied - regarding the accuracy or completeness of any information published on the website. Nothing on this website constitutes professional legal, financial, tax, or regulatory advice.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">8. Limitation of Liability</h2>
            <p className="mb-4">To the fullest extent permitted under Indian law, Aavaran shall not be liable to any party for indirect, incidental, consequential, punitive, or special damages arising out of the use of, or inability to use, this website or our services. Our total aggregate liability to any Client in connection with a service engagement shall not exceed the total fees paid by that Client in the three-month period immediately preceding the event giving rise to the claim.</p>
            <p>These limitations apply regardless of the legal theory under which liability is asserted and even if Aavaran has been informed of the possibility of such damages.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">9. Indemnification</h2>
            <p>You agree to indemnify, defend, and hold harmless Aavaran Technologies LLP and its designated partners, employees, and contractors from and against any claims, liabilities, losses, and expenses (including reasonable legal fees) arising from: (a) your use of the website in breach of these Terms; (b) content or materials you submit that infringe the rights of any third party; or (c) your breach of any applicable law or obligation.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">10. Third-Party References</h2>
            <p>This website may reference or link to third-party tools, technologies, or platforms for informational purposes. Such references do not constitute endorsement. Aavaran takes no responsibility for the content, practices, or reliability of any third-party website or service.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">11. Termination</h2>
            <p>These Terms remain in effect while you use this website or maintain an active engagement with Aavaran. Either party may terminate a service engagement as specified in the applicable service agreement. Aavaran reserves the right to restrict access to this website for any user who violates these Terms. Upon termination of a service engagement, all outstanding fees become immediately payable and each party's obligations with respect to confidentiality and intellectual property survive.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">12. Governing Law</h2>
            <p>These Terms are governed by the laws of India. All disputes arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts located in Thane, Maharashtra, India.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">13. Arbitration</h2>
            <p>In the event of a dispute that cannot be resolved through good-faith negotiation within 30 days of written notice, either party may elect to resolve the matter through binding arbitration under the Arbitration and Conciliation Act, 1996. The seat of arbitration shall be Thane, Maharashtra. Arbitration shall be conducted by a sole arbitrator mutually agreed upon by the parties. Proceedings shall be conducted in the English language.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">14. Severability</h2>
            <p>If any provision of these Terms is found to be invalid, unlawful, or unenforceable under applicable law, that provision shall be modified to the minimum extent required to make it enforceable, or severed if modification is not possible. The remaining provisions shall continue in full force.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">15. Modifications</h2>
            <p>Aavaran may revise these Terms at any time by posting an updated version on this page. Material changes will be notified to active Clients directly. Continued use of the website following the posting of revised Terms constitutes acceptance. If you do not agree with revised Terms, you should discontinue use of the website.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">16. Complete Agreement</h2>
            <p>In the absence of a separate executed service agreement, these Terms and the Privacy Policy together constitute the entire agreement between you and Aavaran Technologies LLP concerning your use of this website and any preliminary service discussions. They supersede all prior representations, communications, and understandings on the same subject matter.</p>
          </section>

          <section className="bg-[#0c3a2c] p-8 rounded-2xl border border-[#207a61] mt-12">
            <h2 className="text-2xl font-serif text-white mb-4">17. Contact</h2>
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

export default TermsOfService;