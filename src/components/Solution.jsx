// src/components/Solution.jsx  ← THE "THIS IS HOW WE FIX IT" MASTERPIECE
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Solution = () => {
  return (
    <section className="py-5 position-relative overflow-hidden" style={{ background: "linear-gradient(135deg, #f8fdf6 0%, #ffffff 100%)" }}>
      {/* Subtle sun rays background */}
      <div className="position-absolute top-0 start-0 w-100 h-100 opacity-10">
        <div className="w-100 h-100" style={{
          background: "radial-gradient(circle at 30% 30%, #FCD34D 0%, transparent 50%)"
        }}></div>
      </div>

      <div className="container px-4 position-relative" style={{ zIndex: 2 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-5"
        >
          <h2 className="display-5 fw-bold mb-4" style={{ color: "#0D8039" }}>
            A Proven, Scalable, Fully Grant-Funded Model
          </h2>
          <p className="lead fs-4 text-muted col-lg-10 mx-auto">
            Sambissy Energy combines international best practices with local ownership to deliver permanent, cost-free electricity for rural Nigeria.
          </p>
        </motion.div>

        {/* Main Layout — Image left, pillars right */}
        <div className="row g-5 align-items-center">
          {/* Left — Hero image with overlay stats */}
          <div className="col-lg-6">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="position-relative rounded-4 overflow-hidden shadow-2xl"
            >
              <img
                src="/assets/images/hero-5.jpg"
                alt="Solar-powered Nigerian village"
                className="img-fluid"
                style={{ border: "12px solid #FCD34D", borderRadius: "16px" }}
              />

              {/* Floating mini-stats on image */}
              <div className="position-absolute top-50 start-50 translate-middle text-center text-white">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.8, type: "spring" }}
                  className="bg-success bg-opacity-90 rounded-pill px-5 py-4 shadow-lg"
                >
                  <h3 className="display-6 fw-black mb-0">25+ Year</h3>
                  <p className="fs-5 mb-0">System Lifespan</p>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Right — The 4 Pillars */}
          <div className="col-lg-6">
            {[
              {
                num: "01",
                title: "100% Grant-Funded",
                desc: "No loans, no tariffs, no cost recovery. Communities receive electricity completely free.",
                icon: "gift",
              },
              {
                num: "02",
                title: "Community Ownership",
                desc: "Every system is transferred to a registered local cooperative trained and equipped for long-term operations.",
                icon: "users",
              },
              {
                num: "03",
                title: "Tier-1 Technology Only",
                desc: "We deploy globally proven brands (Victron, Deye, JA Solar, etc.) with 25-year performance warranties.",
                icon: "award",
              },
              {
                num: "04",
                title: "Full Transparency & Reporting",
                desc: "Real-time monitoring dashboard + quarterly independent audits + open data for all donors.",
                icon: "eye",
              },
            ].map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2 + 0.6 }}
                className="d-flex mb-4"
              >
                <div
                  className="flex-shrink-0 d-flex align-items-center justify-content-center rounded-circle me-4"
                  style={{
                    width: "80px",
                    height: "80px",
                    background: "#0D8039",
                    color: "#FCD34D",
                    fontSize: "2rem",
                  }}
                >
                  {pillar.num}
                </div>
                <div>
                  <h4 className="fw-bold mb-2" style={{ color: "#0D8039" }}>
                    {pillar.title}
                  </h4>
                  <p className="fs-5 text-muted mb-0">{pillar.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="text-center mt-5 py-5 bg-success bg-opacity-5 rounded-4"
        >
          <h3 className="fw-bold mb-3" style={{ color: "#0D8039" }}>
            Ready to Deploy at National Scale
          </h3>
          <p className="fs-4 text-muted col-lg-9 mx-auto mb-4">
            50 communities in 2026 → 500 by 2028 → 1,000+ by 2030
          </p>
          <div>
            <Link
              to="/projects"
              className="btn btn-success btn-lg rounded-pill px-5 py-3 me-3"
            >
              View 5-Year Roadmap
            </Link>
            <Link
              to="/contact"
              className="btn btn-outline-success btn-lg rounded-pill px-5 py-3"
            >
              Discuss Partnership
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Solution;