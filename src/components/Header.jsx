import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Phone } from 'lucide-react';
import styles from './Header.module.css';
import logo from '../assets/eclipsels-logo.png';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'Our Company' },
  { to: '/services', label: 'Our Services' },
  { to: '/clients', label: 'Our Clients' },
  { to: '/carriers', label: 'Our Carriers' },
  { to: '/contact', label: 'Contact' }
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link className={styles.logo} to="/" onClick={() => setIsOpen(false)}>
          <img src={logo} alt="Eclipse Logistics Solutions" className={styles.logoImage} />
          <span>Eclipse Logistics</span>
        </Link>

        <button
          type="button"
          className={styles.menuButton}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`${styles.nav} ${isOpen ? styles.open : ''}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`.trim()}
              end={item.to === '/'}
            >
              {item.label}
            </NavLink>
          ))}
          <a className={styles.phone} href="tel:+19568310128">
            <Phone size={14} />
            (956) 831-0128
          </a>
          <Link className="btn btnPrimary" to="/contact" onClick={() => setIsOpen(false)}>
            Request a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
