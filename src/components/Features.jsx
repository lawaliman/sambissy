import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
  const sectionRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    itemsRef.current.forEach((item, index) => {
      if (item) {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          scale: 0.8,
          opacity: 0,
          rotation: -10,
          duration: 0.6,
          delay: index * 0.1,
          ease: 'back.out(1.7)'
        });
      }
    });
  }, []);

  const features = [
    {
      icon: '📋',
      title: 'Contract Acquisition',
      description: 'We secure funding and contracts from government, NGOs, and international organizations'
    },
    {
      icon: '🤝',
      title: 'Partnership Building',
      description: 'We build strong relationships with communities, stakeholders, and funding partners'
    },
    {
      icon: '⚡',
      title: 'Project Management',
      description: 'End-to-end project management from planning to implementation and maintenance'
    },
    {
      icon: '📊',
      title: 'Impact Tracking',
      description: 'Comprehensive monitoring and reporting to ensure project success and sustainability'
    }
  ];

  return (
    <section 
      ref={sectionRef} 
      className="py-5 position-relative"
      style={{
        background: 'linear-gradient(135deg, var(--green-50) 0%, var(--yellow-50) 100%)',
        padding: 'var(--spacing-xl) 0',
        overflow: 'hidden'
      }}
    >
      {/* Animated Grid Background */}
      <div 
        className="position-absolute w-100 h-100"
        style={{
          backgroundImage: `
            linear-gradient(var(--green-200) 1px, transparent 1px),
            linear-gradient(90deg, var(--green-200) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          opacity: 0.2,
          top: 0,
          left: 0,
          zIndex: 0
        }}
      />

      <div className="container-custom position-relative" style={{ zIndex: 1 }}>
        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 700,
              color: 'var(--green-800)',
              marginBottom: '1rem'
            }}
          >
            Why Partner With Us
          </h2>
        </motion.div>

        <div className="row g-4">
          {features.map((feature, index) => (
            <div
              key={index}
              ref={(el) => (itemsRef.current[index] = el)}
              className="col-md-6 col-lg-3"
            >
              <motion.div
                className="text-center p-4 h-100"
                style={{
                  background: 'var(--white)',
                  borderRadius: '20px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  border: '1px solid var(--green-200)'
                }}
                whileHover={{ 
                  y: -10,
                  scale: 1.05,
                  boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                  transition: { duration: 0.3 }
                }}
              >
                <motion.div
                  style={{ fontSize: '4rem', marginBottom: '1rem' }}
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.3
                  }}
                >
                  {feature.icon}
                </motion.div>
                <h4 
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    color: 'var(--green-800)',
                    marginBottom: '0.75rem'
                  }}
                >
                  {feature.title}
                </h4>
                <p 
                  style={{
                    color: 'var(--gray-800)',
                    lineHeight: 1.6,
                    fontSize: '0.95rem'
                  }}
                >
                  {feature.description}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
