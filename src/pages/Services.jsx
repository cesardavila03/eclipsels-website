import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, ChevronRight, Globe, Package, ShieldCheck, Truck, Warehouse } from 'lucide-react';
import styles from './Services.module.css';

const services = [
  {
    icon: Truck,
    title: 'Freight Forwarding',
    text: 'Full truckload (FTL), less-than-truckload (LTL), and intermodal shipping across North America.',
    points: ['FTL & LTL shipping', 'Intermodal services', 'Expedited freight', 'Temperature-controlled freight']
  },
  {
    icon: Globe,
    title: 'Carrier Coordination',
    text: 'We connect shippers with our network of vetted carriers and maintain strict performance standards.',
    points: ['Vetted carrier network', 'Load matching', 'Rate negotiation', 'Performance monitoring']
  },
  {
    icon: Warehouse,
    title: 'Warehousing Support',
    text: 'Strategic warehousing and distribution center solutions to optimize inventory management.',
    points: ['Inventory management', 'Cross-docking', 'Distribution services', 'Order fulfillment']
  },
  {
    icon: BarChart3,
    title: 'Logistics Consulting',
    text: 'Data-driven supply chain analysis and optimization to reduce cost and increase efficiency.',
    points: ['Supply chain analysis', 'Route optimization', 'Cost reduction strategies', 'Technology integration']
  },
  {
    icon: Package,
    title: 'Specialized Freight',
    text: 'Handling oversized, hazardous, and high-value freight with certified carriers and controls.',
    points: ['Oversized loads', 'Hazmat certified', 'High-value cargo', 'Flatbed & specialized trailers']
  },
  {
    icon: ShieldCheck,
    title: 'Compliance & Insurance',
    text: 'Regulatory compliance support and comprehensive cargo insurance at every stage.',
    points: ['DOT compliance', 'Cargo insurance', 'Claims management', 'Safety audits']
  }
];

export default function Services() {
  useEffect(() => {
    document.title = 'Eclipse Logistics Solutions | Services';
  }, []);

  return (
    <>
      <section className="pageHero" aria-labelledby="services-title">
        <div className="container">
          <p className="eyebrow orangeEyebrow">What We Offer</p>
          <h1 id="services-title">Our Services</h1>
          <p>Comprehensive logistics solutions designed to keep your supply chain moving efficiently.</p>
        </div>
      </section>

      <section className="pageSection">
        <div className="container">
          <div className={styles.grid}>
            {services.map((service) => (
              <article className="card" key={service.title}>
                <span className="iconBadge">
                  <service.icon size={28} />
                </span>
                <h2>{service.title}</h2>
                <p>{service.text}</p>
                <ul>
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaBand}>
        <div className="container">
          <h2>Need a Custom Logistics Solution?</h2>
          <p>Every supply chain is unique. Let us build a tailored plan for your business.</p>
          <Link className="btn btnDark" to="/contact">
            Get a Free Quote <ChevronRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
