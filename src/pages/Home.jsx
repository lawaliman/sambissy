import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import Problem from '../components/Problem';
import Solutions from '../components/Solutions';
import Features from '../components/Features';
import Impact from '../components/Impact';
import CTA from '../components/CTA';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Hero />
      <Problem />
      <Solutions />
      <Features />
      <Impact />
      <CTA />
    </motion.div>
  );
};

export default Home;
