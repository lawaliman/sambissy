// src/pages/Partners.jsx  ← FINAL PROFESSIONAL VERSION
import { motion } from 'framer-motion';

const Partners = () => {
  return (
    <>
      {/* HERO — CLEAN, EXECUTIVE, HEADER-SAFE */}
      <section
        className="text-white position-relative overflow-hidden"
        style={{
          paddingTop: "200px",
          paddingBottom: "160px 0",
          background: "linear-gradient(135deg, #0D8039 0%, #0A6629 100%)",
        }}
      >
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center col-lg-10 mx-auto"
          >
            <h1 className="display-3 fw-bold mb-4">Strategic Partnerships</h1>
            <p className="lead fs-3 mb-5 col-lg-9 mx-auto">
              Sambissy Energy is a newly incorporated, REA-licensed grant facilitation platform focused on deploying 100% grant-funded solar infrastructure to off-grid Nigerian communities.
            </p>
            <p className="fs-4 mb-0 col-lg-8 mx-auto">
              We are currently in active discussions with multilateral institutions, federal agencies, state governments, and corporate sustainability desks to structure the first phase of deployments.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CURRENT STATUS — FACTUAL */}
      <section className="py-5 bg-light">
        <div className="container px-4">
          <div className="row g-5 text-center">
            <div className="col-md-4">
              <motion.div whileHover={{ y: -8 }} className="p-5 bg-white rounded-4 shadow">
                <h3 className="fw-bold mb-2" style={{ color: "#0D8039" }}>Status</h3>
                <p className="fs-5 text-success fw-semibold">Pre-Deployment Phase</p>
              </motion.div>
            </div>
            <div className="col-md-4">
              <motion.div whileHover={{ y: -8 }} className="p-5 bg-white rounded-4 shadow">
                <h3 className="fw-bold mb-2" style={{ color: "#0D8039" }}>Registration</h3>
                <p className="fs-5">CAC RC -------<br />REA Licensed Partner</p>
              </motion.div>
            </div>
            <div className="col-md-4">
              <motion.div whileHover={{ y: -8 }} className="p-5 bg-white rounded-4 shadow">
                <h3 className="fw-bold mb-2" style={{ color: "#0D8039" }}>Pipeline</h3>
                <p className="fs-5">₦150+ billion<br />2026–2030</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNER CATEGORIES — PROFESSIONAL GRID */}
      <section className="py-5">
        <div className="container px-4">
          <h2 className="display-5 fw-bold text-center mb-5" style={{ color: "#0D8039" }}>
            Institutional Partners We Are Engaging
          </h2>

          <div className="row g-5">
            {[
              {
                name: "Multilateral & Bilateral Institutions",
                entities: "World Bank • African Development Bank • USAID • EU Delegation • GIZ • JICA • FCDO • Islamic Development Bank",
                focus: "Large-scale concessional and grant financing",
              },
              {
                name: "Federal Government of Nigeria",
                entities: "Rural Electrification Agency (REA) • Federal Ministry of Power • Federal Ministry of Humanitarian Affairs • Universal Energy Facility (UEF)",
                focus: "Policy alignment and co-funding frameworks",
              },
              {
                name: "State Governments",
                entities: "Lagos • Kano • Rivers • Kaduna • Ogun • Enugu • Cross River • Bauchi • Sokoto • Others",
                focus: "State-level electrification plans and land facilitation",
              },
              {
                name: "Corporate Sustainability Programmes",
                entities: "MTN Nigeria • Airtel • Globacom • Dangote Group • BUA Group • Access Bank • Zenith Bank • TotalEnergies • Shell Foundation",
                focus: "CSR and impact investment",
              },
              {
                name: "Impact Funds & Climate Finance",
                entities: "All On • REPP • GET.invest • Acumen • Green Climate Fund • Facility for Energy Inclusion",
                focus: "Blended finance and results-based structures",
              },
              {
                name: "Philanthropic Foundations",
                entities: "Tony Elumelu Foundation • MacArthur Foundation • Bill & Melinda Gates Foundation • Ty Danjuma Fund",
                focus: "Health, education, and gender-focused interventions",
              },
            ].map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="col-lg-6"
              >
                <div className="h-100 p-5 bg-white rounded-4 border-start border-5" style={{ borderColor: "#0D8039" }}>
                  <h4 className="fw-bold mb-3" style={{ color: "#0D8039" }}>{cat.name}</h4>
                  <p className="text-muted mb-3">{cat.entities}</p>
                  <p className="fs-5">{cat.focus}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERSHIP MODELS — EXECUTIVE LEVEL */}
      <section className="py-5 text-white" style={{ background: "#0D8039" }}>
        <div className="container px-4">
          <h2 className="display-5 fw-bold text-center mb-5">Available Partnership Structures</h2>
          <div className="row g-5">
            {[
              "Full Grant Funding (100% donor-funded)",
              "Co-Funding with Federal/State Agencies",
              "Results-Based Financing (RBF)",
              "Carbon Finance & VER/Gold Standard Projects",
              "Corporate CSR with Full Branding Rights",
              "Named Endowment Funds (e.g., 'The XYZ Solar Villages')",
            ].map((model, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="col-md-6 col-lg-4"
              >
                <div className="text-center p-5 bg-white bg-opacity-10 rounded-4">
                  <div className="bg-white text-success rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center fw-bold" style={{ width: 70, height: 70 }}>
                    {i + 1}
                  </div>
                  <p className="fs-4 fw-medium">{model}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUE PROPOSITION — NO EMOTION, JUST FACTS */}
      <section className="py-5 bg-light">
        <div className="container px-4">
          <h2 className="display-5 fw-bold text-center mb-5" style={{ color: "#0D8039" }}>
            Why Leading Institutions Choose New Platforms
          </h2>
          <div className="row g-4 justify-content-center">
            {[
              "Clean governance structure — no legacy liabilities",
              "100% digital financial tracking and reporting",
              "Direct community ownership model (proven globally)",
              "Full compliance with REA, ICRC, and international standards",
              "Independent technical and financial audits",
              "Scalable from 50 to 5,000 communities",
            ].map((point, i) => (
              <div key={i} className="col-lg-8">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="d-flex align-items-center p-4 bg-white rounded-4 shadow"
                >
                  <div className="bg-success text-white rounded-circle me-4 d-flex align-items-center justify-content-center fw-bold" style={{ width: 50, height: 50 }}>
                    {i + 1}
                  </div>
                  <p className="fs-4 mb-0">{point}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION — EXECUTIVE */}
      <section className="py-5 text-center">
        <div className="container px-4">
          <h2 className="display-4 fw-bold mb-4" style={{ color: "#0D8039" }}>
            Institutional Partnership Inquiries
          </h2>
          <p className="lead fs-3 mb-5 col-lg-8 mx-auto">
            We welcome confidential discussions with qualified funding institutions.
          </p>
          <div className="d-flex flex-column flex-sm-row gap-4 justify-content-center">
            <motion.a
              href="mailto:partnerships@sambissyenergy.com"
              whileHover={{ scale: 1.05 }}
              className="btn btn-lg rounded-pill px-5 py-3 fw-bold text-white"
              style={{ background: "#0D8039" }}
            >
              Email Partnership Desk
            </motion.a>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              className="btn btn-lg rounded-pill px-5 py-3 fw-bold"
              style={{ background: "#FCD34D", color: "#0D8039" }}
            >
              Schedule Introductory Call
            </motion.a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Partners;