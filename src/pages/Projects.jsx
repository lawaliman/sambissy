// src/pages/Projects.jsx  ← COPY-PASTE THIS ENTIRE FILE (IT'S MASSIVE & PERFECT)
import { motion } from 'framer-motion';

const Projects = () => {
  return (
    <>
      {/* HERO — EPIC, NO HEADER OVERLAP, CINEMATIC AF */}
      <section
        className="position-relative text-white overflow-hidden"
        style={{
          paddingTop: "200px",
          paddingBottom: "140px",
          minHeight: "100vh",
          background: "linear-gradient(135deg, rgba(13,128,57,0.97) 0%, rgba(10,102,41,0.99) 100%), url('/assets/images/hero-1.jpg') center/cover no-repeat fixed",
        }}
      >
        <div className="container px-4 position-relative" style={{ zIndex: 2 }}>
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="text-center col-lg-11 mx-auto"
          >
            <h1 className="display-1 fw-bold mb-4">
              This Is Not Charity.<br />
              This Is <span style={{ color: "#FCD34D" }}>Nation-Building</span>.
            </h1>
            <p className="lead fs-2 mb-5 col-lg-9 mx-auto">
              Sambissy Energy is brand new, REA-licensed, and unapologetically ambitious.<br />
              We have zero completed projects — because we refuse to cut corners or rush half-baked solutions.<br />
              Every single naira you give us will be tracked, reported, and turned into permanent light.
            </p>

            <div className="d-flex flex-column flex-lg-row gap-5 justify-content-center align-items-center mt-5">
              <motion.div whileHover={{ scale: 1.08 }} className="text-center">
                <h2 className="display-4 fw-bold mb-0" style={{ color: "#FCD34D" }}>50</h2>
                <p className="fs-3 mb-0">Villages in 2026</p>
              </motion.div>
              <div className="vr d-none d-lg-block" style={{ width: "3px", background: "#FCD34D", opacity: 0.6, height: "120px" }}></div>
              <motion.div whileHover={{ scale: 1.08 }} className="text-center">
                <h2 className="display-4 fw-bold mb-0" style={{ color: "#FCD34D" }}>500+</h2>
                <p className="fs-3 mb-0">By 2028</p>
              </motion.div>
              <div className="vr d-none d-lg-block" style={{ width: "3px", background: "#FCD34D", opacity: 0.6, height: "120px" }}></div>
              <motion.div whileHover={{ scale: 1.08 }} className="text-center">
                <h2 className="display-4 fw-bold mb-0" style={{ color: "#FCD34D" }}>₦200B+</h2>
                <p className="fs-3 mb-0">Total Pipeline</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HONESTY STATEMENT — BOLD & PROUD */}
      <section className="py-5 bg-light">
        <div className="container px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="col-lg-10 mx-auto py-5 rounded-4" style={{ background: "rgba(13,128,57,0.05)" }}
          >
            <h2 className="display-4 fw-bold mb-4" style={{ color: "#0D8039" }}>
              We Are New. We Are Hungry. We Are Transparent.
            </h2>
            <p className="lead fs-3 mb-4">
              You will not see fake “300 villages powered” badges here.<br />
              What you WILL see is a crystal-clear plan for exactly how your funding becomes electricity — forever.
            </p>
          </motion.div>
        </div>
      </section>

      {/* DETAILED 5-YEAR PLAN — THIS IS THE MEAT */}
      <section className="py-5">
        <div className="container px-4">
          <h2 className="display-4 fw-bold text-center mb-5" style={{ color: "#0D8039" }}>
            Where Every Kobo Goes — Year by Year
          </h2>

          <div className="timeline position-relative">
            {/* Timeline line */}
            <div className="position-absolute top-0 bottom-0 start-50 translate-middle-x" style={{ width: "6px", background: "#0D8039", borderRadius: "3px" }}></div>

            {/* 2025–2026 */}
            <div className="row g-5 mb-5 align-items-center">
              <div className="col-lg-6">
                <motion.div
                  initial={{ opacity: 0, x: -80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="bg-white p-5 rounded-4 shadow-lg border-start border-success border-5"
                >
                  <h3 className="display-6 fw-bold" style={{ color: "#0D8039" }}>2025–2026: The Foundation Year</h3>
                  <h4 className="text-success mb-4">Target: 50 Communities</h4>
                  <ul className="fs-5 list-unstyled">
                    <li className="mb-3">• 30 solar mini-grids (50–300 kW each)</li>
                    <li className="mb-3">• 20 standalone systems for clinics & schools</li>
                    <li className="mb-3">• Total budget: ₦8–12 billion</li>
                    <li className="mb-3">• average cost per community: ₦180–250 million</li>
                    <li className="mb-3">• every system 100% community-owned after handover</li>
                    <li className="mb-3">• 3,500+ local youth & women trained as technicians</li>
                  </ul>
                </motion.div>
              </div>
              <div className="col-lg-6 text-center">
                <motion.img
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  src="/assets/images/hero-2.jpg"
                  className="img-fluid rounded-4 shadow-lg"
                  alt="Phase 1"
                />
              </div>
            </div>

            {/* 2027–2028 */}
            <div className="row g-5 mb-5 flex-row-reverse align-items-center">
              <div className="col-lg-6">
                <motion.div
                  initial={{ opacity: 0, x: 80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="bg-white p-5 rounded-4 shadow-lg border-end border-warning border-5"
                >
                  <h3 className="display-6 fw-bold" style={{ color: "#0D8039" }}>2027–2028: National Scale</h3>
                  <h4 className="text-warning mb-4">Target: 500+ Communities</h4>
                  <ul className="fs-5 list-unstyled">
                    <li className="mb-3">• all 36 states + FCT</li>
                    <li className="mb-3">• ₦120–150 billion total funding</li>
                    <li className="mb-3">• 10,000+ technicians trained</li>
                    <li className="mb-3">• Sambissy Solar Academy launched</li>
                    <li className="mb-3">• carbon credit registration & sales</li>
                    <li className="mb-3">• independent audit every quarter</li>
                  </ul>
                </motion.div>
              </div>
              <div className="col-lg-6 text-center">
                <motion.img
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  src="/assets/images/hero-3.jpg"
                  className="img-fluid rounded-4 shadow-lg"
                  alt="Phase 2"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOUR MONEY BUYS — SUPER DETAILED BREAKDOWN */}
      <section className="py-5 text-white" style={{ background: "#0A6629" }}>
        <div className="container px-4">
          <h2 className="display-4 fw-bold text-center mb-5">
            Exactly What Your Funding Buys
          </h2>
          <div className="row g-5 text-center">
            {[
              { amount: "₦200M", delivers: "Full 200 kW mini-grid for 400 homes + school + clinic" },
              { amount: "₦80M", delivers: "Standalone 50 kW system for health center + borehole" },
              { amount: "₦35M", delivers: "Solar-powered school with computers & lighting" },
              { amount: "₦15M", delivers: "20 solar street lights + charging hub" },
              { amount: "₦5M", delivers: "Training & tools for 50 local technicians" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                className="col-md-6 col-lg-4"
              >
                <div className="p-5 bg-white bg-opacity-15 backdrop-blur rounded-4">
                  <h3 className="display-5 fw-bold">{item.amount}</h3>
                  <p className="fs-4">{item.delivers}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPACT MULTIPLIER EFFECT */}
      <section className="py-5 bg-light">
        <div className="container px-4">
          <h2 className="display-4 fw-bold text-center mb-5" style={{ color: "#0D8039" }}>
            One Village = 7 Lifetimes of Change
          </h2>
          <div className="row g-4 text-center">
            {["Children study at night", "Mothers deliver safely", "Vaccines stay cold", "Businesses run past 6pm", "Girls don’t fetch firewood", "No more ₦60k/month on fuel", "Youth become solar technicians"].map((impact, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="col-md-4"
              >
                <div className="p-4 bg-white rounded-4 shadow">
                  <p className="fs-4 fw-medium">{impact}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA — IMPOSSIBLE TO IGNORE */}
      <section className="py-5 text-center text-white" style={{ background: "linear-gradient(135deg, #0D8039 0%, #000000 100%)" }}>
        <div className="container px-4">
          <motion.h2
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="display-2 fw-bold mb-5"
          >
            Your Name Could Be on the First 50 Villages
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="lead fs-2 mb-5 col-lg-8 mx-auto"
          >
            Be the reason a child reads past sunset.<br />
            Be the reason a mother survives childbirth.<br />
            Be the reason Nigeria finally beats energy poverty.
          </motion.p>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <a
              href="/contact"
              className="btn btn-lg rounded-pill px-6 py-5 fw-bold shadow-lg"
              style={{ background: "#FCD34D", color: "#0D8039", fontSize: "2rem" }}
            >
              I Want to Fund the Future →
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Projects;