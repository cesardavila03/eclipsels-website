import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import styles from './Footer.module.css';
import logo from '../assets/eclipsels-logo.png';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <section>
          <div className={styles.brandRow}>
            <img src={logo} alt="Eclipse Logistics Solutions" className={styles.logoMark} />
            <h2>Eclipse Logistics</h2>
          </div>
          <p>
            Delivering excellence in freight forwarding, carrier coordination, and logistics solutions worldwide.
          </p>
        </section>

        <section>
          <h3>Quick Links</h3>
          <div className={styles.links}>
            <Link to="/about">Our Company</Link>
            <Link to="/services">Our Services</Link>
            <Link to="/clients">Our Clients</Link>
            <Link to="/carriers">Our Carriers</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
        </section>

        <section>
          <h3>Contact</h3>
          <div className={styles.links}>
            <a href="tel:+19568310128" className={styles.contactItem}>
              <Phone size={14} />
              <span>(956) 831-0128</span>
            </a>
            <a href="mailto:d2d@ecplisels.com" className={styles.contactItem}>
              <Mail size={14} />
              <span>d2d@ecplisels.com</span>
            </a>
            <a
              className={`${styles.contactItem} ${styles.addressItem}`}
              href="https://www.google.com/maps/search/?api=1&query=146+Blue+Ridge+Pkwy,+Laredo,+TX+78045"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open address in Google Maps"
            >
              <MapPin size={14} />
              <span>146 Blue Ridge Pkwy, Laredo, TX 78045</span>
            </a>
          </div>
        </section>

        <section>
          <h3>Legal</h3>
          <div className={styles.links}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
          <div className={styles.social}>
            <a href="#" aria-label="LinkedIn placeholder">L</a>
            <a href="#" aria-label="Twitter placeholder">T</a>
            <a href="#" aria-label="Facebook placeholder">F</a>
          </div>
        </section>
      </div>
      <div className={styles.bottom}>
        <div className="container">© {new Date().getFullYear()} Eclipse Logistics Solutions. All rights reserved.</div>
      </div>
    </footer>
  );
}
