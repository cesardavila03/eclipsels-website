import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Star } from 'lucide-react';
import styles from './Clients.module.css';

const clientNames = [
  'Apex Manufacturing',
  'NovaTech',
  'FreshGo Foods',
  'Summit Steel',
  'Pacific Distributors',
  'GreenLeaf Co.',
  'Titan Industries',
  'BlueLine Corp'
];

const cases = [
  {
    name: 'Apex Manufacturing',
    industry: 'Manufacturing',
    challenge: 'Inconsistent delivery times and rising freight costs were impacting production schedules.',
    result: '30% improvement in on-time delivery and 15% cost reduction within the first quarter.'
  },
  {
    name: 'FreshGo Foods',
    industry: 'Food & Beverage',
    challenge: 'Needed reliable temperature-controlled shipping across multiple states with tight windows.',
    result: '99.2% on-time rate maintained over 12 months with zero spoilage incidents.'
  }
];

const testimonials = [
  {
    quote:
      'Eclipse transformed our supply chain. On-time delivery improved by 30% within the first quarter.',
    name: 'Sarah Mitchell',
    role: 'VP of Operations, Apex Manufacturing'
  },
  {
    quote:
      'Their carrier network is unmatched. We reduced shipping costs by 18% while improving reliability.',
    name: 'David Chen',
    role: 'Supply Chain Director, NovaTech'
  },
  {
    quote:
      'Professional, responsive, and always going the extra mile. Eclipse is the partner every shipper needs.',
    name: 'Maria Gonzalez',
    role: 'Logistics Manager, FreshGo Foods'
  },
  {
    quote:
      'Eclipse stands out for transparency, communication, and ability to handle heavy haul freight seamlessly.',
    name: 'Robert Kim',
    role: 'CEO, Summit Steel'
  }
];

export default function Clients() {
  useEffect(() => {
    document.title = 'Eclipse Logistics Solutions | Clients';
  }, []);

  return (
    <>
      <section className="pageHero" aria-labelledby="clients-title">
        <div className="container">
          <p className="eyebrow orangeEyebrow">Our Clients</p>
          <h1 id="clients-title">Companies That Trust Us</h1>
          <p>
            We are proud to partner with industry leaders across manufacturing, retail, food & beverage, and more.
          </p>
        </div>
      </section>

      <section className="pageSection">
        <div className="container">
          <div className={styles.logoGrid}>
            {clientNames.map((client) => (
              <article key={client} className="card">
                {client}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.caseBand}>
        <div className="container">
          <header className="sectionTitle">
            <p className="eyebrow orangeEyebrow">Case Studies</p>
            <h2>Real Results for Real Businesses</h2>
          </header>
          <div className={styles.caseGrid}>
            {cases.map((item) => (
              <article key={item.name} className="card">
                <h3>{item.name}</h3>
                <p className={styles.industry}>{item.industry}</p>
                <p>
                  <strong>Challenge:</strong> {item.challenge}
                </p>
                <p>
                  <strong className={styles.resultLabel}>Result:</strong> {item.result}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pageSection">
        <div className="container">
          <header className="sectionTitle">
            <p className="eyebrow orangeEyebrow">Testimonials</p>
            <h2>What Our Clients Say</h2>
          </header>
          <div className={styles.testGrid}>
            {testimonials.map((item) => (
              <article key={item.name} className="card">
                <div className={styles.stars}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={`${item.name}-star-${i}`} size={16} fill="currentColor" />
                  ))}
                </div>
                <p>{item.quote}</p>
                <h3>{item.name}</h3>
                <p className={styles.role}>{item.role}</p>
              </article>
            ))}
          </div>
          <div className={styles.ctaWrap}>
            <Link className="btn btnPrimary" to="/contact">
              Become a Client <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
