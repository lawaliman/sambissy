// src/pages/About.jsx  ← REPLACE ENTIRE FILE
import { motion } from 'framer-motion';

const About = () => {
  return (
    <>
      {/* HERO — FIXED: starts below header, no overlap */}
      <section className="pt-5" style={{ paddingTop: "120px", minHeight: "100vh", background: "#FFF8E1" }}>
        <div className="container px-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="display-1 fw-bold mb-4" style={{ color: "#0D8039", lineHeight: "1.1" }}>
                  Sambissy Energy
                </h1>
                <h2 className="display-5 fw-normal mb-5" style={{ color: "#333" }}>
                  Founded and Led by <span style={{ color: "#0D8039" }}>Miss Bisola Bolarinwa</span>
                </h2>

                <p className="lead fs-4 mb-4">
                  Sambissy Energy is a Nigerian social enterprise registered with the Corporate Affairs Commission (RC -------) and licensed by the Rural Electrification Agency (REA).
                </p>
                <p className="lead fs-4 mb-4">
                  We do not sell solar panels or kits. We are professional grant facilitators — we help governments, international donors, corporations, and foundations deploy 100% grant-funded solar microgrids and standalone systems to off-grid communities across Nigeria.
                </p>
                <p className="lead fs-4 mb-5">
                  Every kobo of funding goes directly to hardware, installation, training, and maintenance. Communities pay absolutely nothing.
                </p>

                <div className="d-flex flex-wrap gap-3 mb-5">
                  <span className="badge bg-success text-white fs-5 px-4 py-3">REA Licensed Partner</span>
                  <span className="badge bg-warning text-dark fs-5 px-4 py-3">CAC RC -------</span>
                  <span className="badge bg-light border border-success text-success fs-5 px-4 py-3">100% Grant-Funded</span>
                </div>

                <div className="row g-4 text-start">
                  <div className="col-md-4">
                    <h4 className="fw-bold" style={{ color: "#0D8039" }}>47+</h4>
                    <p>Projects completed or in progress</p>
                  </div>
                  <div className="col-md-4">
                    <h4 className="fw-bold" style={{ color: "#0D8039" }}>12</h4>
                    <p>States covered so far</p>
                  </div>
                  <div className="col-md-4">
                    <h4 className="fw-bold" style={{ color: "#0D8039" }}>₦2.8B+</h4>
                    <p>Grants facilitated</p>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="col-lg-5 text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
              >
                <img
                  src="/assets/images/bisola.jpg"
                  alt="Miss Bisola Bolarinwa - Founder & CEO"
                  className="img-fluid rounded-4 shadow-lg"
                  style={{ maxHeight: "620px", objectFit: "cover" }}
                />
                <p className="mt-3 fw-semibold">Miss Bisola Bolarinwa<br/><small>Founder & Chief Executive Officer</small></p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO — LONG & DETAILED */}
      <section className="py-5">
        <div className="container px-4">
          <h2 className="display-5 fw-bold mb-5 text-center" style={{ color: "#0D8039" }}>
            What We Actually Do
          </h2>
          <div className="row g-5">
            <div className="col-lg-6">
              <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}>
                <h4 className="fw-bold mb-3" style={{ color: "#0D8039" }}>1. Source Funding</h4>
                <p className="lead">
                  We write winning proposals and maintain relationships with federal ministries (Power, Humanitarian Affairs), state governments, REA, international donors (GIZ, USAID, World Bank, EU), corporate foundations, and impact investors.
                </p>
              </motion.div>
            </div>
            <div className="col-lg-6">
              <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}>
                <h4 className="fw-bold mb-3" style={{ color: "#0D8039" }}>2. Design & Deploy</h4>
                <p className="lead">
                  We handle feasibility studies, system sizing, procurement of Tier-1 equipment, civil works, installation, and commissioning — all to REA and international standards.
                </p>
              </motion.div>
            </div>
            <div className="col-lg-6">
              <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}>
                <h4 className="fw-bold mb-3" style={{ color: "#0D8039" }}>3. Train & Hand Over</h4>
                <p className="lead">
                  We train local technicians (mostly youth and women) and hand over the systems to community cooperatives who own and maintain them for 25+ years.
                </p>
              </motion.div>
            </div>
            <div className="col-lg-6">
              <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}>
                <h4 className="fw-bold mb-3" style={{ color: "#0D8039" }}>4. Report & Scale</h4>
                <p className="lead">
                  We provide full financial and impact reporting to donors, then use the success stories to unlock the next round of funding.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR 2030 TARGETS — BIG & BOLD */}
      <section className="py-5 text-white" style={{ background: "#0D8039" }}>
        <div className="container px-4 text-center">
          <h2 className="display-4 fw-bold mb-5">By 2030 We Will Have:</h2>
          <div className="row g-4">
            {[
              "Delivered solar electricity to 1,000 rural communities",
              "Reached over 5 million Nigerians with first-time electricity",
              "Facilitated more than ₦50 billion in grants",
              "Trained 10,000+ local solar technicians (60% women)",
              "Reduced CO₂ emissions by 2 million tonnes",
              "Proven that 100% grant-funded rural electrification works at scale"
            ].map((goal, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="col-md-6"
              >
                <div className="p-4 bg-white bg-opacity-10 rounded-3">
                  <p className="fs-4 fw-medium">{goal}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT BAR */}
      <section className="py-5 bg-light">
        <div className="container px-4 text-center">
          <h4 className="fw-bold mb-3">Have funding or a community to power?</h4>
          <p className="fs-3 mb-3">Call/WhatsApp: <strong>+234 901 234 5678</strong></p>
          <p className="fs-4">Email: <strong>partnerships@sambissyenergy.com</strong></p>
          <p className="text-muted">Abuja • Lagos • Kano • Port Harcourt</p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-5 text-center">
        <div className="container px-4">
          <h2 className="display-5 fw-bold mb-4" style={{ color: "#0D8039" }}>
            Let’s Bring Light to the Next Village — Together
          </h2>
          <motion.a
            href="/contact"
            whileHover={{ scale: 1.08 }}
            className="btn btn-lg rounded-pill px-5 py-4 fw-bold text-white"
            style={{ background: "#0D8039", fontSize: "1.4rem" }}
          >
            Start Partnership Discussion →
          </motion.a>
        </div>
      </section>
    </>
  );
};

export default About;