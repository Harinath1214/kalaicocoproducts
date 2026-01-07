import Head from 'next/head';
import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import ContactForm from '../components/ContactForm';
import styles from '../styles/Contact.module.css';

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact Us - Coconut Products Co.</title>
        <meta name="description" content="Get in touch with Coconut Products Co. for inquiries, orders, and business partnerships." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <section className={styles.contactHero}>
        <div className={styles.container}>
          <h1 className={styles.pageTitle}>Contact Us</h1>
          <p className={styles.pageSubtitle}>
            Get in touch with us for inquiries, orders, or partnerships
          </p>
        </div>
      </section>

      <section className={styles.contactSection}>
        <div className={styles.container}>
          <div className={styles.contactLayout}>
            <div className={styles.contactInfo}>
              <h2 className={styles.sectionTitle}>Get in Touch</h2>
              <p className={styles.sectionDescription}>
                We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>

              <div className={styles.infoCards}>
                <div className={styles.infoCard}>
                  <div className={styles.iconWrapper}>
                    <FiMapPin className={styles.icon} />
                  </div>
                  <h3>Address</h3>
                  <p>Kalai Coco Products ( Group of Kamal & Co)
                  Elaayur Main Rd, Semmankoodal, Tamil Nadu 636304</p>
                </div>

                <div className={styles.infoCard}>
                  <div className={styles.iconWrapper}>
                    <FiPhone className={styles.icon} />
                  </div>
                  <h3>Phone</h3>
                  <p>
                    <a href="tel:+91 9025973435">+91 9025973435</a>
                  </p>
                </div>

                <div className={styles.infoCard}>
                  <div className={styles.iconWrapper}>
                    <FiMail className={styles.icon} />
                  </div>
                  <h3>Email</h3>
                  <p>
                    <a href="mailto:contact@kalaicocoproducts.com">contact@kalaicocoproducts.com</a>
                  </p>
                </div>
              </div>

              <div className={styles.mapContainer}>
                <h3 className={styles.mapTitle}>Find Us</h3>
                <div className={styles.mapWrapper}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.123456789!2d78.0216722!3d11.7002599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babfb5345aa2a4b%3A0xad9ed7c40da2c1b9!2sKalai%20Coco%20Products!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin"
                    width="100%"
                    height="300"
                    style={{ border: 0, borderRadius: '8px' }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Business Location"
                  ></iframe>
                </div>
              </div>
            </div>

            <div className={styles.contactFormWrapper}>
              <h2 className={styles.sectionTitle}>Send us a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

