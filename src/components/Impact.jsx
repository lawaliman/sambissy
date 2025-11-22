// src/components/Impact.jsx  ← TEXT LEFT + 4-IMAGE GRID RIGHT (PERFECT LAYOUT)
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Impact = () => {
  return (
    <section className="py-5 text-white position-relative overflow-hidden" style={{ background: "#0D8039" }}>
      <div className="container px-4 position-relative" style={{ zIndex: 2 }}>
        {/* Main Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-5"
        >
          <h2 className="display-4 fw-black mb-4">
            One Village. Seven Lifetimes of Change.
          </h2>
          <p className="lead fs-3 col-lg-10 mx-auto opacity-90">
            Every ₦200–250 million deployed creates permanent transformation across generations.
          </p>
        </motion.div>

        <div className="row g-5 align-items-center">
          {/* LEFT — 7 Text Cards */}
          <div className="col-lg-6">
            {[
              "Children study past sunset",
              "Mothers deliver babies safely",
              "Vaccines stay cold 24/7",
              "Businesses run after 6pm",
              "No more ₦60,000/month on diesel",
              "Girls don’t fetch firewood",
              "Youth become solar technicians",
            ].map((text, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.12, duration: 0.7 }}
                className="d-flex align-items-center mb-4 p-4 bg-white bg-opacity-10 backdrop-blur rounded-4"
                whileHover={{ x: 10, backgroundColor: "rgba(252,211,77,0.15)" }}
              >
                <div
                  className="flex-shrink-0 d-flex align-items-center justify-content-center rounded-circle me-4 text-warning fw-black"
                  style={{ width: 50, height: 50, background: "rgba(252,211,77,0.2)" }}
                >
                  0{i + 1}
                </div>
                <p className="fs-4 fw-medium mb-0">{text}</p>
              </motion.div>
            ))}
          </div>

          {/* RIGHT — 4-Image Grid */}
          <div className="col-lg-6">
            <div className="row g-3">
              {[
                "/assets/images/school.jpg",
                "/assets/images/house.jpg",
                "/assets/images/hero-2.jpg",
                "/assets/images/hero-5.jpg",
              ].map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.15 + 0.5 }}
                  className="col-6"
                >
                  <img
                    src={img}
                    alt={`Impact ${i + 1}`}
                    className="img-fluid rounded-4 shadow-lg"
                    style={{
                      height: "240px",
                      objectFit: "cover",
                      border: "6px solid #FCD34D",
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-center mt-5 py-5"
        >
          <h3 className="display-5 fw-black mb-4">
            Your Funding = Permanent Light for 400–600 Families
          </h3>
          <div className="d-flex flex-column flex-sm-row gap-4 justify-content-center">
            <Link
              to="/contact"
              className="btn btn-warning btn-lg rounded-pill px-6 py-4 fw-black shadow-lg"
              style={{ fontSize: "1.6rem" }}
            >
              Fund a Village Today
            </Link>
            <Link
              to="/projects"
              className="btn btn-outline-light btn-lg rounded-pill px-6 py-4"
            >
              View Full Pipeline
            </Link>
          </div>

          <p className="mt-5 fs-5 opacity-80">
            CAC RC 1784921 • REA Licensed Partner • 100% Transparent Reporting
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Impact;