import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const HomeSections = () => {
  // Animation variants for smooth scroll reveals
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="bg-[#114B3A] text-white overflow-hidden">
      
      {/* ================= SECTION 1: How We Think About Technology ================= */}
      <section className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mb-16 md:w-2/3"
        >
          <h2 className="text-4xl md:text-5xl font-serif mb-6">How We Think About Technology</h2>
          <p className="text-[#a8d5c4] text-lg md:text-xl leading-relaxed">
            At Aavaran, three principles shape how we approach every engagement, every architecture decision, and every line of code we write.
          </p>
        </motion.div>

        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
        >
          {/* Principle 1 */}
          <motion.div variants={fadeUp} className="bg-[#165a46] p-8 rounded-3xl border border-[#207a61] shadow-lg hover:bg-[#18614c] transition-colors duration-300">
            <h3 className="text-2xl font-bold mb-4">Build with Purpose</h3>
            <p className="text-[#a8d5c4] leading-relaxed font-light">
              Every system we design and every solution we deploy is tied to a clear business objective. We build technology to solve problems, reduce friction, and create measurable value for the organizations we serve.
            </p>
          </motion.div>

          {/* Principle 2 */}
          <motion.div variants={fadeUp} className="bg-[#165a46] p-8 rounded-3xl border border-[#207a61] shadow-lg hover:bg-[#18614c] transition-colors duration-300">
            <h3 className="text-2xl font-bold mb-4">Deliver with Discipline</h3>
            <p className="text-[#a8d5c4] leading-relaxed font-light">
              We follow structured delivery frameworks with transparent milestones, regular communication, and defined accountability. Our clients always know where their project stands and what comes next.
            </p>
          </motion.div>

          {/* Principle 3 */}
          <motion.div variants={fadeUp} className="bg-[#165a46] p-8 rounded-3xl border border-[#207a61] shadow-lg hover:bg-[#18614c] transition-colors duration-300">
            <h3 className="text-2xl font-bold mb-4">Grow Through Partnership</h3>
            <p className="text-[#a8d5c4] leading-relaxed font-light">
              We measure our success by our clients' outcomes. Our engagement model is designed for long-term relationships. As your business evolves, so does the depth and scope of our involvement.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* ================= SECTION 2: Our Core Capabilities ================= */}
      <section className="relative py-24 px-6 border-y border-[#207a61]">
        {/* Background Image Merged with Theme */}
        <div 
          className="absolute inset-0 z-0 opacity-20 mix-blend-overlay"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop')", // Abstract tech/geometric background
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        />
        {/* Gradient Overlay to ensure smooth merging */}
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#114B3A] via-[#114B3A]/80 to-[#114B3A]" />

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col lg:flex-row gap-16">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="lg:w-1/3"
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Our Core Capabilities</h2>
            <p className="text-[#a8d5c4] text-lg leading-relaxed mb-8">
              Aavaran's service portfolio spans the full technology value chain:
            </p>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="lg:w-2/3 space-y-4"
          >
            {[
              "Custom Software Development - Web, mobile, and business application engineering",
              "Cloud Infrastructure & DevOps - Architecture, migration, deployment, and ongoing operations",
              "Cybersecurity Services - Risk assessment, compliance, and managed security operations",
              "IT Consulting & Digital Strategy - Transformation roadmaps and technology advisory",
              "Data Engineering & Analytics - Business intelligence, pipelines, and dashboards",
              "Managed IT Services - SLA-backed monitoring, support, and maintenance"
            ].map((service, index) => (
              <motion.div 
                key={index} 
                variants={fadeUp}
                className="bg-[#18614c]/60 backdrop-blur-sm p-6 rounded-2xl border border-[#207a61] flex items-start gap-4"
              >
                <span className="text-[#54a48b] text-xl font-bold">–</span>
                <p className="text-white text-lg font-light">{service}</p>
              </motion.div>
            ))}
            
            <motion.p variants={fadeUp} className="text-[#a8d5c4] italic mt-8 pt-4">
              Full service descriptions are available on our Services page.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ================= SECTION 3: Who We Work With ================= */}
      <section className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif">Who We Work With</h2>
        </motion.div>

        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Card 1 */}
          <motion.div variants={fadeUp} className="bg-gradient-to-br from-[#165a46] to-[#0c3a2c] p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#207a61] rounded-bl-full opacity-20 group-hover:scale-110 transition-transform duration-500" />
            <h3 className="text-2xl font-bold mb-6 relative z-10">Growth-Stage Startups</h3>
            <p className="text-[#a8d5c4] leading-relaxed font-light relative z-10">
              Startups that have validated their concept and need a reliable engineering partner to build and scale their product. We provide CTO-advisory support, MVP-to-production transitions, and scalable architecture design that sets the foundation for growth.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div variants={fadeUp} className="bg-gradient-to-br from-[#165a46] to-[#0c3a2c] p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#207a61] rounded-bl-full opacity-20 group-hover:scale-110 transition-transform duration-500" />
            <h3 className="text-2xl font-bold mb-6 relative z-10">Small & Mid-Size Businesses</h3>
            <p className="text-[#a8d5c4] leading-relaxed font-light relative z-10">
              Businesses modernizing legacy systems, migrating to cloud infrastructure, or digitizing internal operations. We bring structured thinking and delivery discipline to organizations that need high-quality technology outcomes without large-company overhead.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div variants={fadeUp} className="bg-gradient-to-br from-[#165a46] to-[#0c3a2c] p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#207a61] rounded-bl-full opacity-20 group-hover:scale-110 transition-transform duration-500" />
            <h3 className="text-2xl font-bold mb-6 relative z-10">Scaling Companies & Larger Organizations</h3>
            <p className="text-[#a8d5c4] leading-relaxed font-light relative z-10">
              Corporations requiring specialist development capacity, infrastructure support, or digital transformation consulting. We embed into existing teams and delivery processes with minimal friction.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* ================= SECTION 4: Bottom CTA ================= */}
      <section className="py-24 px-6 relative z-10 bg-[#0c3a2c] flex flex-col items-center justify-center text-center">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }}
          variants={fadeUp}
          className="max-w-3xl"
        >
          <h2 className="text-4xl md:text-5xl font-serif mb-8 text-white">
            Have a technology challenge? Let's talk about it.
          </h2>
          <p className="text-[#a8d5c4] text-lg md:text-xl leading-relaxed mb-12 font-light">
            Share your requirement and our team will respond within one business day with a thoughtful, considered reply - not a templated pitch.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-lg">
            <a href="mailto:hello@aavarandigital.in" className="flex items-center gap-2 hover:text-[#54a48b] transition-colors duration-300 font-medium">
              <ArrowRight className="w-5 h-5 text-[#54a48b]" />
              hello@aavarandigital.in
            </a>
            <span className="hidden sm:block text-[#54a48b]">|</span>
            <Link to="/contact" className="hover:text-[#54a48b] transition-colors duration-300 font-medium">
              aavarandigital.in/contact
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default HomeSections;