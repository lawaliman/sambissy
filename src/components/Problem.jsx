// src/components/Problem.jsx  ← CLEAN, PROFESSIONAL, DATA-RICH, VISUALLY STUNNING
import { motion } from 'framer-motion';

const Problem = () => {
  const stats = [
    {
      number: "85 Million",
      label: "Nigerians lack access to electricity",
      source: "World Bank, 2024",
      img: "/assets/images/hero-3.jpg", // wide shot: dark village from distance
    },
    {
      number: "₦4.5 Trillion",
      label: "Annual national expenditure on generator fuel",
      source: "NBS / REA, 2024",
      img: "/assets/images/problem.jpeg", // generator in front of shop/house
    },
    {
      number: "68%",
      label: "Rural health facilities operate without reliable power",
      source: "Federal Ministry of Health, 2023",
      img: "/assets/images/picc.jpg", // dark clinic interior or exterior
    },
    {
      number: "62%",
      label: "Rural students unable to study after sunset",
      source: "UNESCO / Nigerian Education Survey, 2024",
      img: "/assets/images/solution.jpeg", // student studying by kerosene/phone
    },
  ];

  return (
    <section className="py-5 bg-white">
      <div className="container px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-5"
        >
          <h2 className="display-5 fw-bold" style={{ color: "#0D8039" }}>
            Nigeria’s Rural Energy Access Challenge
          </h2>
          <p className="lead fs-4 text-muted col-lg-10 mx-auto">
            Despite significant progress in urban areas, rural communities continue to face systemic barriers to reliable, clean electricity.
          </p>
        </motion.div>

        {/* Stats Grid — Clean cards with images */}
        <div className="row g-5">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              className="col-lg-6"
            >
              <div className="card border-0 shadow-lg rounded-4 overflow-hidden h-100">
                <img
                  src={stat.img}
                  alt={stat.label}
                  className="card-img-top"
                  style={{ height: "280px", objectFit: "cover" }}
                />
                <div className="card-body p-5">
                  <h3 className="display-5 fw-bold mb-3" style={{ color: "#0D8039" }}>
                    {stat.number}
                  </h3>
                  <p className="fs-4 fw-medium text-dark mb-3">{stat.label}</p>
                  <p className="text-muted small fst-italic">Source: {stat.source}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Closing statement */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-5"
        >
          <p className="fs-3 text-muted col-lg-10 mx-auto">
            These challenges are well-documented and widely acknowledged by government, development partners, and the private sector. 
            What has been missing is a scalable, transparent, and fully grant-funded delivery mechanism.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Problem;