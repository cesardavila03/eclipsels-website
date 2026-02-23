import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Eye, Target } from 'lucide-react';
import styles from './About.module.css';

const team = [
  { initials: 'JC', name: 'James Carter', role: 'CEO & Founder' },
  { initials: 'LN', name: 'Lisa Nguyen', role: 'VP of Operations' },
  { initials: 'MJ', name: 'Marcus Johnson', role: 'Head of Carrier Relations' },
  { initials: 'RA', name: 'Rachel Adams', role: 'Director of Sales' }
];

export default function About() {
  useEffect(() => {
    document.title = 'Eclipse Logistics Solutions | Our Company';
  }, []);

  return (
    <>
      <section className="pageHero" aria-labelledby="about-title">
        <div className="container">
          <p className="eyebrow orangeEyebrow">About Us</p>
          <h1 id="about-title">Our Company</h1>
          <p>Founded on the principle that logistics should be simple, transparent, and reliable.</p>
        </div>
      </section>

      <section className="pageSection">
        <div className={`container ${styles.storyWrap}`}>
          <article>
            <p className="eyebrow orangeEyebrow">Our Story</p>
            <h2>15+ Years of Logistics Excellence</h2>
            <p>
              Eclipse Logistics Solutions was founded with a clear mission: bridge the gap between shippers and
              carriers with unmatched service and reliability. What started as a small brokerage has grown into a
              full-service logistics provider trusted by businesses across North America.
            </p>
            <p>
              We combine freight forwarding, supply chain management, and carrier coordination expertise to deliver
              solutions that save time and reduce operational risk.
            </p>
            <Link className="btn btnPrimary" to="/contact">
              Work With Us <ChevronRight size={16} />
            </Link>
          </article>
          <div className={styles.imageCard} aria-hidden="true" />
        </div>
      </section>

      <section className={styles.midBand}>
        <div className={`container ${styles.twoCol}`}>
          <article className="card">
            <span className="iconBadge">
              <Target size={24} />
            </span>
            <h3>Our Mission</h3>
            <p>
              To provide innovative, cost-effective logistics solutions that empower businesses to move freight
              confidently and efficiently.
            </p>
          </article>
          <article className="card">
            <span className="iconBadge">
              <Eye size={24} />
            </span>
            <h3>Our Vision</h3>
            <p>
              To be the most trusted logistics partner in North America, known for transparency, reliability, and
              measurable client outcomes.
            </p>
          </article>
        </div>
      </section>

      <section className="pageSection">
        <div className="container">
          <header className="sectionTitle">
            <p className="eyebrow orangeEyebrow">Leadership</p>
            <h2>Meet Our Team</h2>
          </header>
          <div className={styles.teamGrid}>
            {team.map((person) => (
              <article className="card" key={person.name}>
                <span>{person.initials}</span>
                <h3>{person.name}</h3>
                <p>{person.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
