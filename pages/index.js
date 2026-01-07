import { useState, useEffect } from 'react';
import Link from 'next/link';
import Head from 'next/head';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroImages = [
    { src: '/images/Coco peth 1.jpg', alt: 'Coco peth' },
    { src: '/images/Coco coir 1.jpg', alt: 'Coco coir' },
    { src: '/images/Coconut 1.jpg', alt: 'Coconut' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000); // Auto-scroll every 5 seconds

    return () => clearInterval(timer);
  }, [heroImages.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <>
      <Head>
        <title>Home - Kalai Coconut Products. | Premium Coconut-Based Products</title>
        <meta name="description" content="Premium coconut-based products including coconut oil, copra, coconut shells, and more. Quality products for wholesale and retail." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Premium Coconut Products</h1>
          <p className={styles.heroSubtitle}>
            Your trusted source for high-quality coconut-based products. 
            From organic Coco peth, Coco coir, Coconut to sustainable by-products, we deliver excellence in every product.
          </p>
          <div className={styles.heroButtons}>
            <Link href="/products" className={`${styles.btn} ${styles.btnPrimary}`}>
              View Products
            </Link>
            <Link href="/contact" className={`${styles.btn} ${styles.btnSecondary}`}>
              Get Quote
            </Link>
          </div>
        </div>
        <div className={styles.heroImage}>
          <div className={styles.imageSlider}>
            {heroImages.map((image, index) => (
              <div
                key={index}
                className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
              >
                <img 
                  src={image.src} 
                  alt={image.alt}
                  className={styles.image}
                />
              </div>
            ))}
            <button 
              className={styles.sliderBtn} 
              onClick={prevSlide}
              aria-label="Previous image"
            >
              <FiChevronLeft />
            </button>
            <button 
              className={`${styles.sliderBtn} ${styles.nextBtn}`} 
              onClick={nextSlide}
              aria-label="Next image"
            >
              <FiChevronRight />
            </button>
            <div className={styles.sliderDots}>
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  className={`${styles.dot} ${index === currentSlide ? styles.active : ''}`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.features}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Why Choose Us</h2>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🌴</div>
              <h3>Premium Quality</h3>
              <p>We source the finest coconuts and process them with care to deliver products that meet the highest standards.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>♻️</div>
              <h3>Sustainable</h3>
              <p>Our production processes are environmentally friendly, ensuring sustainability for future generations.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🚚</div>
              <h3>Bulk Supply</h3>
              <p>We specialize in wholesale and bulk orders, providing competitive prices for businesses of all sizes.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>✓</div>
              <h3>Certified</h3>
              <p>Our products are certified and tested, ensuring quality and safety in every batch we deliver.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <h2>Ready to Place an Order?</h2>
            <p>Browse our products or contact us for wholesale pricing and custom orders.</p>
            <div className={styles.ctaButtons}>
              <Link href="/products" className={`${styles.btn} ${styles.btnPrimary}`}>
                Browse Products
              </Link>
              <Link href="/contact" className={`${styles.btn} ${styles.btnOutline}`}>
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

