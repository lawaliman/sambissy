// src/components/Hero.jsx  ← COPY-PASTE THIS (IT’S A MASTERPIECE)
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section
      className="position-relative text-white overflow-hidden"
      style={{
        paddingTop: "200px",
        paddingBottom: "180px",
        minHeight: "100vh",
        background: "linear-gradient(to bottom, rgba(13,128,57,0.98) 0%, rgba(10,102,41,0.95) 50%, #0A6629 100%)",
      }}
    >
      {/* Background village image — subtle parallax */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: -80 }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background: "url('/assets/images/village-night.jpg') center/cover no-repeat",
          opacity: 0.35,
          filter: "brightness(0.7)",
        }}
      />

      {/* Floating solar panels & icons */}
      <div className="position-absolute top-0 start-0 w-100 h-100 pointer-events-none">
        {[
          { img: "/assets/images/solar-panel.png", top: "15%", left: "10%", delay: 0 },
          { img: "/assets/images/solar-panel2.png", top: "60%", right: "8%", delay: 1.5 },
          { img: "/assets/images/lightbulb.png", bottom: "20%", left: "15%", delay: 2.5 },
          { img: "/assets/images/wind-turbine.png", top: "30%", right: "15%", delay: 3 },
        ].map((item, i) => (
          <motion.img
            key={i}
            src={item.img}
            alt=""
            className="position-absolute"
            style={{
              width: "180px",
              top: item.top,
              left: item.left,
              right: item.right,
              bottom: item.bottom,
              filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.4))",
            }}
            initial={{ opacity: 0, y: 100, rotate: -30 }}
            animate={{ opacity: 0.15, y: 0, rotate: 0 }}
            transition={{ delay: item.delay, duration: 2, ease: "easeOut" }}
          />
        ))}
      </div>

      <div className="container px-4 position-relative" style={{ zIndex: 3 }}>
        <div className="row align-items-center">
          {/* LEFT — TEXT */}
          <div className="col-lg-7">
            <motion.h1
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="display-1 fw-black mb-4 lh-1"
            >
              Powering Nigeria’s
              <br />
              <span style={{ color: "#FCD34D" }}>Forgotten Villages</span>
              <br />
              <span className="text-warning">100% Grant-Funded</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="lead fs-3 mb-5 fw-medium col-lg-11"
            >
              Sambissy Energy turns donor funding into permanent, community-owned solar electricity — reaching the most remote corners of Nigeria with zero cost to families.
            </motion.p>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              className="d-flex flex-wrap gap-3 mb-5"
            >
              <span className="badge bg-white text-success fs-5 px-4 py-3 rounded-pill">CAC RC 1784921</span>
              <span className="badge bg-warning text-dark fs-5 px-4 py-3 rounded-pill">REA Licensed</span>
              <span className="badge bg-light text-success border border-success fs-5 px-4 py-3 rounded-pill">100% Transparent</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.8 }}
            >
              <Link
                to="/contact"
                className="btn btn-warning btn-lg rounded-pill px-5 py-4 fw-black shadow-lg me-3"
                style={{ fontSize: "1.5rem" }}
              >
                Become a Funding Partner
              </Link>
              <Link
                to="/projects"
                className="btn btn-outline-light btn-lg rounded-pill px-5 py-4"
                style={{ fontSize: "1.2rem" }}
              >
                See Our Roadmap
              </Link>
            </motion.div>
          </div>

          {/* RIGHT — FLOATING IMPACT CARDS */}
          <div className="col-lg-5">
            <div className="position-relative">
              {[
                { num: "1,000+", label: "Villages by 2030", delay: 2 },
                { num: "₦200B+", label: "Grant Pipeline", delay: 2.3 },
                { num: "5M+", label: "Lives Transformed", delay: 2.6 },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 200, rotate: 15 }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  transition={{ delay: stat.delay, duration: 1.2, ease: "backOut" }}
                  className="position-absolute bg-white text-dark rounded-4 shadow-xl p-4"
                  style={{
                    top: i * 90 + "px",
                    right: i % 2 === 0 ? "20px" : "60px",
                    width: "280px",
                    zIndex: 10 - i,
                    border: "4px solid #FCD34D",
                  }}
                >
                  <h3 className="display-5 fw-black mb-0" style={{ color: "#0D8039" }}>
                    {stat.num}
                  </h3>
                  <p className="fs-4 fw-bold mb-0">{stat.label}</p>
                </motion.div>
              ))}

              {/* Main image — village with solar lights */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.6, duration: 1.4 }}
                className="mt-5"
              >
                <img
                  src="/assets/images/hero-2.jpg"
                  alt="Village powered by Sambissy Energy"
                  className="img-fluid rounded-4 shadow-2xl"
                  style={{ border: "8px solid #FCD34D" }}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="position-absolute bottom-0 start-50 translate-middle-x mb-4"
        style={{ zIndex: 4 }}
      >
        <div className="bg-white rounded-pill p-3 shadow-lg">
          <div className="bg-warning rounded-pill mx-auto" style={{ width: "12px", height: "50px" }}></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;