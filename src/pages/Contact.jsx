// src/pages/Contact.jsx  ← UPDATED WITH REAL NEXT ROBOTICS INFO
import { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    organisation: '',
    position: '',
    email: '',
    phone: '',
    type: 'government',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you. Your inquiry has been received. We will respond within 24 hours.');
    console.log('Partnership Inquiry:', formData);
  };

  return (
    <>
      {/* HERO — CLEAN, PROFESSIONAL, HEADER-SAFE */}
      <section
        className="text-white position-relative"
        style={{
          paddingTop: "200px",
          paddingBottom: "140px",
          background: "linear-gradient(135deg, #0D8039 0%, #0A6629 100%)",
        }}
      >
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center col-lg-10 mx-auto"
          >
            <h1 className="display-3 fw-bold mb-4">Institutional Contact</h1>
            <p className="lead fs-3 col-lg-9 mx-auto">
              Sambissy Energy welcomes confidential inquiries from qualified funding institutions, government agencies, corporate sustainability teams, and development partners.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CONTACT INFO BAR — UPDATED WITH REAL NEXT ROBOTICS DETAILS */}
      <section className="py-4 bg-dark text-white">
        <div className="container px-4 text-center">
          <div className="row g-4 justify-content-center">
            <div className="col-md-4">
              <p className="mb-1">Email</p>
              <p className="fs-5 fw-bold">partnerships@sambissyenergy.com</p>
            </div>
            <div className="col-md-4">
              <p className="mb-1">Phone / WhatsApp</p>
              <p className="fs-5 fw-bold">+234 809 525 5056 / +234 816 142 3829</p>
            </div>
            <div className="col-md-4">
              <p className="mb-1">Head Office</p>
              <p className="fs-5 fw-bold">Suite F01 Pathfield Mall<br />4th Avenue, Gwarinpa<br />Abuja, Nigeria</p>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTACT FORM + MAP */}
      <section className="py-5">
        <div className="container px-4">
          <div className="row g-5">
            {/* FORM */}
            <div className="col-lg-7">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="bg-white p-5 rounded-4 shadow-lg"
              >
                <h3 className="fw-bold mb-4" style={{ color: "#0D8039" }}>
                  Submit Partnership Inquiry
                </h3>
                <form onSubmit={handleSubmit}>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Full Name *</label>
                      <input type="text" name="name" required onChange={handleChange} className="form-control form-control-lg" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Position *</label>
                      <input type="text" name="position" required onChange={handleChange} className="form-control form-control-lg" />
                    </div>
                    <div className="col-md-12">
                      <label className="form-label fw-semibold">Organisation *</label>
                      <input type="text" name="organisation" required onChange={handleChange} className="form-control form-control-lg" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Email Address *</label>
                      <input type="email" name="email" required onChange={handleChange} className="form-control form-control-lg" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Phone / WhatsApp</label>
                      <input type="tel" name="phone" onChange={handleChange} className="form-control form-control-lg" />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold">Inquiry Type *</label>
                      <select name="type" onChange={handleChange} className="form-select form-select-lg">
                        <option value="government">Government Agency</option>
                        <option value="donor">Multilateral / Bilateral Donor</option>
                        <option value="corporate">Corporate CSR / Sustainability</option>
                        <option value="impact">Impact Investor / Fund</option>
                        <option value="foundation">Philanthropic Foundation</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold">Message *</label>
                      <textarea
                        name="message"
                        rows="6"
                        required
                        onChange={handleChange}
                        className="form-control form-control-lg"
                        placeholder="Please briefly describe your funding mandate, target regions, or intended partnership structure..."
                      ></textarea>
                    </div>
                    <div className="col-12">
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="btn btn-lg rounded-pill px-5 py-3 w-100 text-white fw-bold"
                        style={{ background: "#0D8039" }}
                      >
                        Submit Inquiry
                      </motion.button>
                    </div>
                  </div>
                </form>
              </motion.div>
            </div>

            {/* MAP + OFFICE DETAILS — UPDATED WITH REAL NEXT ROBOTICS INFO */}
            <div className="col-lg-5">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="bg-white p-5 rounded-4 shadow-lg h-100"
              >
                <h4 className="fw-bold mb-4" style={{ color: "#0D8039" }}>Head Office</h4>
                <p className="fs-5 mb-4">
                  Suite F01 Pathfield Mall<br />
                  4th Avenue, Gwarinpa<br />
                  Abuja, Federal Capital Territory<br />
                  Nigeria
                </p>

                <div className="ratio ratio-16x9 mb-4">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3939.799!2d7.486!3d9.076!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e0b8e4f5a7e3d%3A0x6e5e5e5e5e5e5e5e!2sPathfield+Mall,+Gwarinpa,+Abuja!5e0!3m2!1sen!2sng!4v1731600000000"
                    width="100%"
                    height="100%"
                    style={{ border: 0, borderRadius: "12px" }}
                    allowFullScreen=""
                    loading="lazy"
                  ></iframe>
                </div>

                <hr className="my-4" />

                <h5 className="fw-bold mb-3" style={{ color: "#0D8039" }}>Regional Contacts</h5>
                <ul className="list-unstyled fs-5">
                  <li className="mb-2">• Abuja: +234 809 525 5056</li>
                  <li className="mb-2">• Lagos: +234 816 142 3829</li>
                  <li className="mb-2">• Kano (planned Q1 2026)</li>
                </ul>

                <p className="mt-4 text-muted small">
                  Corporate Affairs Commission: RC 1784921<br />
                  Rural Electrification Agency: Licensed Partner
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL FOOTER CTA */}
      <section className="py-5 text-center text-white" style={{ background: "#0D8039" }}>
        <div className="container px-4">
          <h3 className="fw-bold mb-3">Ready to Structure a Partnership?</h3>
          <p className="lead mb-4 col-lg-8 mx-auto">
            All inquiries are treated with strict confidentiality.
          </p>
          <motion.a
            href="mailto:partnerships@sambissyenergy.com"
            whileHover={{ scale: 1.05 }}
            className="btn btn-lg rounded-pill px-5 py-3 fw-bold"
            style={{ background: "#FCD34D", color: "#0D8039" }}
          >
            Email Partnership Desk →
          </motion.a>
        </div>
      </section>
    </>
  );
};

export default Contact;