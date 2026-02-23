import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, ChevronRight, Clock, Globe, Shield, Star, Truck, Warehouse } from 'lucide-react';
import styles from './Home.module.css';

const stats = [
  { value: '15+', label: 'Years Experience' },
  { value: '5,000+', label: 'Shipments/Year' },
  { value: '98%', label: 'On-Time Delivery' },
  { value: '200+', label: 'Carrier Partners' }
];

const serviceCards = [
  {
    icon: Truck,
    title: 'Freight Forwarding',
    text: 'Full truckload, LTL, and intermodal solutions across North America.'
  },
  {
    icon: Globe,
    title: 'Carrier Coordination',
    text: 'Connecting shippers with vetted carriers for reliable transport.'
  },
  {
    icon: Warehouse,
    title: 'Warehousing Support',
    text: 'Strategic warehousing and distribution center management.'
  },
  {
    icon: BarChart3,
    title: 'Logistics Consulting',
    text: 'Data-driven insights to optimize your supply chain.'
  }
];

const trustPoints = [
  {
    icon: Shield,
    title: 'Vetted Carriers',
    text: 'Every carrier in our network is thoroughly vetted for safety and reliability.'
  },
  {
    icon: Clock,
    title: 'Real-Time Tracking',
    text: 'Full shipment visibility with proactive status updates from pickup to delivery.'
  },
  {
    icon: Globe,
    title: 'Nationwide Coverage',
    text: 'Capacity across major North American lanes with responsive support teams.'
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
      'Professional, responsive, and always going the extra mile. Eclipse is a trusted logistics partner.',
    name: 'Maria Gonzalez',
    role: 'Logistics Manager, FreshGo Foods'
  }
];

export default function Home() {
  useEffect(() => {
    document.title = 'Eclipse Logistics Solutions | Home';
  }, []);

  return (
    <>
      <section className={styles.hero} aria-labelledby="home-hero-title">
        <div className={`container ${styles.heroInner}`}>
          <p className="eyebrow orangeEyebrow">Freight & Logistics Solutions</p>
          <h1 id="home-hero-title">
            Move Your Freight with <span>Confidence</span>
          </h1>
          <p>
            Eclipse Logistics Solutions delivers reliable freight forwarding, carrier coordination, and supply chain
            management so your goods arrive on time, every time.
          </p>
          <div className={styles.actions}>
            <Link className="btn btnPrimary" to="/contact">
              Request a Quote <ChevronRight size={20} />
            </Link>
            <Link className="btn btnGhost" to="/services">
              Our Services
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.stats} aria-label="Company statistics">
        <div className={`container ${styles.statGrid}`}>
          {stats.map((item) => (
            <article key={item.label}>
              <h2>{item.value}</h2>
              <p>{item.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pageSection">
        <div className="container">
          <header className="sectionTitle">
            <p className="eyebrow orangeEyebrow">What We Do</p>
            <h2>End-to-End Logistics Solutions</h2>
            <p>From freight forwarding to warehousing, we provide comprehensive services for resilient supply chains.</p>
          </header>
          <div className={styles.serviceGrid}>
            {serviceCards.map((card) => (
              <article className="card" key={card.title}>
                <span className="iconBadge">
                  <card.icon size={24} />
                </span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
          <div className={styles.centerAction}>
            <Link className="btn btnDark" to="/services">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.trustBand}>
        <div className="container">
          <header className={`${styles.lightTitle} sectionTitle`}>
            <p className="eyebrow orangeEyebrow">Why Eclipse</p>
            <h2>Built on Trust, Driven by Results</h2>
          </header>
          <div className={styles.trustGrid}>
            {trustPoints.map((item) => (
              <article key={item.title}>
                <span className={styles.trustIcon}>
                  <item.icon size={28} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pageSection">
        <div className="container">
          <header className="sectionTitle">
            <p className="eyebrow orangeEyebrow">Testimonials</p>
            <h2>Trusted by Industry Leaders</h2>
          </header>
          <div className={styles.testimonialGrid}>
            {testimonials.map((item) => (
              <article className="card" key={item.name}>
                <div className={styles.stars}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={`${item.name}-star-${i}`} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className={styles.quote}>"{item.quote}"</p>
                <h3>{item.name}</h3>
                <p className={styles.role}>{item.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.bottomCta}>
        <div className="container">
          <h2>Ready to Optimize Your Supply Chain?</h2>
          <p>Get a free quote today and discover how Eclipse Logistics can streamline your freight operations.</p>
          <div className={styles.actions}>
            <Link className="btn btnDark" to="/contact">
              Request a Quote <ChevronRight size={20} />
            </Link>
            <a className="btn btnGhost" href="tel:+19568310128">
              Call (956) 831-0128
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
