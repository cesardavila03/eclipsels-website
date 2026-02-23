import { useEffect } from 'react';
import { ChevronRight, Clock, DollarSign, Shield, TrendingUp } from 'lucide-react';
import styles from './Carriers.module.css';

const benefits = [
  {
    icon: DollarSign,
    title: 'Competitive Pay',
    text: 'Quick pay options and competitive rates for every load. Get paid fast.'
  },
  {
    icon: TrendingUp,
    title: 'Consistent Freight',
    text: 'Access a steady stream of loads across major lanes nationwide.'
  },
  {
    icon: Clock,
    title: 'Fast Onboarding',
    text: 'Simple, streamlined carrier setup. Get approved and hauling in 24 hours.'
  },
  {
    icon: Shield,
    title: 'Dedicated Support',
    text: '24/7 dispatch support with a dedicated carrier representative.'
  }
];

export default function Carriers() {
  useEffect(() => {
    document.title = 'Eclipse Logistics Solutions | Carriers';
  }, []);

  return (
    <>
      <section className={styles.hero} aria-labelledby="carrier-title">
        <div className="container">
          <p className="eyebrow orangeEyebrow">For Carriers</p>
          <h1 id="carrier-title">Partner with Eclipse</h1>
          <p>
            Join our growing network of carrier partners. Get consistent freight, competitive rates, and a team that
            has your back.
          </p>
        </div>
      </section>

      <section className="pageSection">
        <div className="container">
          <header className="sectionTitle">
            <p className="eyebrow orangeEyebrow">Why Partner with Us</p>
            <h2>Carrier Benefits</h2>
          </header>
          <div className={styles.benefitGrid}>
            {benefits.map((item) => (
              <article className="card" key={item.title}>
                <span className="iconBadge">
                  <item.icon size={24} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.formBand}>
        <div className="container">
          <header className="sectionTitle">
            <p className="eyebrow orangeEyebrow">Get Started</p>
            <h2>Carrier Sign-Up</h2>
            <p>Fill out the form below and our carrier team will be in touch within 24 hours.</p>
          </header>
          <form className={`card noCardHover ${styles.form}`}>
            <label>
              Company Name *
              <input type="text" placeholder="Your company name" required />
            </label>
            <label>
              Contact Name *
              <input type="text" placeholder="Full name" required />
            </label>
            <label>
              Email *
              <input type="email" placeholder="email@company.com" required />
            </label>
            <label>
              Phone *
              <input type="tel" placeholder="(956) 831-0128" required />
            </label>
            <label>
              MC Number
              <input type="text" placeholder="MC-XXXXXX" />
            </label>
            <label>
              Equipment Type
              <input type="text" placeholder="Dry Van, Flatbed, Reefer" />
            </label>
            <label className={styles.full}>
              Additional Info
              <textarea rows="4" placeholder="Tell us about your fleet..." />
            </label>
            <button className={`btn btnPrimary ${styles.full}`} type="submit">
              Submit Application <ChevronRight size={16} />
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
