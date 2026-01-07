import Link from 'next/link';
import { FiFacebook, FiInstagram, FiLinkedin, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import styles from '../styles/Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/products', label: 'Products' },
    { href: '/stock-price', label: 'View Stock & Price' },
    { href: '/contact', label: 'Contact Us' },
  ];

  const socialLinks = [
    { icon: FiFacebook, href: '#', label: 'Facebook' },
    { icon: FiInstagram, href: '#', label: 'Instagram' },
    { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>Coconut Products Co.</h3>
            <p className={styles.footerDescription}>
              Your trusted partner for premium coconut-based products. 
              Quality, sustainability, and excellence in every product.
            </p>
            <div className={styles.socialLinks}>
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className={styles.socialLink}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.footerSubtitle}>Quick Links</h4>
            <ul className={styles.footerLinks}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.footerSubtitle}>Contact Info</h4>
            <ul className={styles.contactInfo}>
              <li>
                <FiMapPin className={styles.contactIcon} />
                <span>Kalai Coco Products ( Group of Kamal & Co) Elaayur Main Rd, Semmankoodal, Tamil Nadu 636304</span>
              </li>
              <li>
                <FiPhone className={styles.contactIcon} />
                <a href="tel:++91 9025973435">++91 9025973435</a>
              </li>
              <li>
                <FiMail className={styles.contactIcon} />
                <a href="contact@kalaicocoproducts.com">contact@kalaicocoproducts.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>&copy; {currentYear} Coconut Products Co. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

