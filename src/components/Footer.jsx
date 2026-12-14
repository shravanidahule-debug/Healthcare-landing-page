
import {
  HeartPulse,
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  Globe,
  AtSign,
  Share2
} from 'lucide-react';

import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">

          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="footer-logo-icon">
                <HeartPulse size={25} />
              </span>
              <span>Care<span>Plus</span></span>
            </a>

            <p>
              Your health is our priority. We are committed to providing
              compassionate care and quality healthcare services for everyone.
            </p>

            <div className="footer-socials">
              <a href="#contact" aria-label="Website"><Globe size={18} /></a>
              <a href="#contact" aria-label="Email"><AtSign size={18} /></a>
              <a href="#contact" aria-label="Social Media"><Share2 size={18} /></a>
            </div>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home <ArrowUpRight size={14} /></a>
            <a href="#about-us">About Us <ArrowUpRight size={14} /></a>
            <a href="#services">Our Services <ArrowUpRight size={14} /></a>
            <a href="#doctors">Our Doctors <ArrowUpRight size={14} /></a>
            <a href="#contact">Contact Us <ArrowUpRight size={14} /></a>
          </div>

          <div className="footer-links">
            <h3>Our Services</h3>
            <a href="#services">General Medicine</a>
            <a href="#services">Cardiology</a>
            <a href="#services">Diagnostics</a>
            <a href="#services">Emergency Care</a>
            <a href="#services">Health & Wellness</a>
          </div>

          <div className="footer-contact">
            <h3>Get In Touch</h3>
            <p><MapPin size={18} />Your clinic address goes here</p>
            <p><Phone size={18} />+91 98765 43210</p>
            <p><Mail size={18} />care@careplus.com</p>
            <a href="#contact" className="footer-appointment">
              Book Appointment <ArrowUpRight size={17} />
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} CarePlus. All rights reserved.</p>
          <p>Designed with care for better health.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
