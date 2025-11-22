// Footer.jsx — REPLACE ENTIRE FILE
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="py-5 text-white" style={{ background: "#0D8039" }}>
      <div className="container px-4">
        <div className="row g-5">
          <div className="col-lg-4">
            <img src="/assets/logo.png" alt="Sambissy" style={{ height: "56px", filter: "brightness(0) invert(1)" }} className="mb-4" />
            <p className="mb-4">
              We are the bridge between funding organisations and off-grid Nigerian communities. 
              Every partnership delivers 100% grant-funded solar microgrids that transform lives.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="text-white fs-4">LinkedIn</a>
              <a href="#" className="text-white fs-4">Twitter</a>
              <a href="#" className="text-white fs-4">Instagram</a>
              <a href="#" className="text-white fs-4">YouTube</a>
            </div>
          </div>

          <div className="col-6 col-lg-2">
            <h6 className="fw-bold mb-3">Company</h6>
            <ul className="list-unstyled small">
              {["About Us", "Our Team", "Careers", "Media Kit"].map(x => (
                <li key={x} className="mb-2"><Link to="/" className="text-white text-decoration-none opacity-80 hover-opacity-100">{x}</Link></li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-lg-2">
            <h6 className="fw-bold mb-3">Focus Areas</h6>
            <ul className="list-unstyled small">
              {["Rural Electrification", "Health Centers", "Schools & Education", "Agriculture"].map(x => (
                <li key={x} className="mb-2"><Link to="/" className="text-white text-decoration-none opacity-80 hover-opacity-100">{x}</Link></li>
              ))}
            </ul>
          </div>

          <div className="col-lg-4">
            <h6 className="fw-bold mb-3">Contact & Offices</h6>
            <p className="small mb-1">partnerships@sambissyenergy.com</p>
            <p className="small mb-1">+234 901 234 5678</p>
            <p className="small mb-3">Abuja • Lagos • Kano • Port Harcourt</p>
            <p className="small opacity-75">
              Registered Company: RC -------
            </p>
          </div>
        </div>

        <hr className="my-5 opacity-25" />
        <div className="text-center small opacity-75">
          © 2025 Sambissy Energy Limited • Powering Nigeria’s tomorrow, today.
        </div>
      </div>
    </footer>
  );
};

export default Footer;