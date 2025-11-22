import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const CTA = () => {
  return (
    <section 
      className="py-5 position-relative"
      style={{ 
        background: 'linear-gradient(135deg, var(--yellow-100), var(--green-100))',
        padding: 'var(--spacing-xl) 0',
        overflow: 'hidden'
      }}
    >
      {/* Decorative Elements */}
      <div className="position-absolute w-100 h-100" style={{ top: 0, left: 0, zIndex: 0 }}>
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="position-absolute"
            style={{
              width: `${30 + Math.random() * 40}px`,
              height: `${30 + Math.random() * 40}px`,
              background: i % 2 === 0 
                ? 'radial-gradient(circle, var(--green-300), transparent)'
                : 'radial-gradient(circle, var(--yellow-300), transparent)',
              borderRadius: '50%',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.3
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 30, 0],
              scale: [1, 1.3, 1]
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      <div className="container-custom position-relative" style={{ zIndex: 1 }}>
        <div className="row">
          <div className="col-lg-8 mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                fontWeight: 700,
                color: 'var(--green-800)',
                marginBottom: '1.5rem'
              }}
            >
              Ready to Power Communities?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              style={{
                fontSize: '1.2rem',
                color: 'var(--gray-800)',
                lineHeight: 1.7,
                marginBottom: '2rem',
                maxWidth: '700px',
                margin: '0 auto 2rem'
              }}
            >
              Partner with us to secure funding and contracts for community electrification projects. 
              Let's bring sustainable energy to rural Nigeria together.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="d-flex flex-column flex-md-row gap-3 justify-content-center"
            >
              <Link 
                to="/contact" 
                className="btn-primary-custom"
                style={{
                  padding: '1.25rem 3rem',
                  fontSize: '1.1rem'
                }}
              >
                Get Started Today
              </Link>
              <Link 
                to="/services" 
                className="btn-outline-custom"
                style={{
                  padding: '1.25rem 3rem',
                  fontSize: '1.1rem',
                  borderColor: 'var(--green-600)',
                  color: 'var(--green-700)'
                }}
              >
                Learn More
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
