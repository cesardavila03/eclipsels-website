import { useEffect } from 'react';
import { ChevronRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import styles from './Contact.module.css';

const contactInfo = [
  { icon: Phone, label: 'Phone', value: '(956) 831-0128' },
  { icon: Mail, label: 'Email', value: 'd2d@ecplisels.com' },
  {
    icon: MapPin,
    label: 'Address',
    value: '146 Blue Ridge Pkwy, Laredo, TX 78045',
  },
  {
    icon: Clock,
    label: 'Hours',
    rows: [
      'Mon-Fri: 8:00 AM - 5:00 PM CST',
      'Sat: 09:00 AM - 2:00 PM CST',
      'Sun: Closed',
    ],
  },
];

export default function Contact() {
  useEffect(() => {
    document.title = 'Eclipse Logistics Solutions | Contact';
  }, []);

  return (
    <>
      <section className="pageHero" aria-labelledby="contact-title">
        <div className="container">
          <p className="eyebrow orangeEyebrow">Get In Touch</p>
          <h1 id="contact-title">Contact Us</h1>
          <p>
            Ready to optimize your logistics? Reach out for a free consultation
            or request a quote today.
          </p>
        </div>
      </section>

      <section className="pageSection">
        <div className={`container ${styles.layout}`}>
          <aside>
            <h2>Contact Information</h2>
            <div className={styles.infoList}>
              {contactInfo.map((item) => (
                <article key={item.label}>
                  <span className="iconBadge">
                    <item.icon size={20} />
                  </span>
                  <div>
                    <h3>{item.label}</h3>
                    {item.rows ? (
                      <p>
                        {item.rows.map((row) => (
                          <span key={row} className={styles.infoRow}>
                            {row}
                          </span>
                        ))}
                      </p>
                    ) : (
                      <p>{item.value}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </aside>

          <form className={`card noCardHover ${styles.form}`}>
            <h2>Request a Quote</h2>
            <label>
              Full Name *
              <input type="text" placeholder="Your name" required />
            </label>
            <label>
              Company *
              <input type="text" placeholder="Company name" required />
            </label>
            <label>
              Email *
              <input type="email" placeholder="email@company.com" required />
            </label>
            <label>
              Phone *
              <input type="tel" placeholder="(956) 831-0128" required />
            </label>
            <label className={styles.full}>
              Services Interested In *
              <select defaultValue="" required>
                <option value="" disabled>
                  Select a service...
                </option>
                <option>Freight Forwarding</option>
                <option>Carrier Coordination</option>
                <option>Warehousing Support</option>
                <option>Cross-Border Services</option>
              </select>
            </label>
            <label className={styles.full}>
              Message *
              <textarea
                rows="5"
                placeholder="Tell us about your shipping needs..."
                required
              />
            </label>
            <button className={`btn btnPrimary ${styles.full}`} type="submit">
              Send Message <ChevronRight size={16} />
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
