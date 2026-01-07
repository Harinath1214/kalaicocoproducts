import Head from 'next/head';
import styles from '../styles/About.module.css';

export default function About() {
  return (
    <>
      <Head>
        <title>About Us - Coconut Products Co.</title>
        <meta name="description" content="Learn about Coconut Products Co., our mission, values, and commitment to quality coconut-based products." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <section className={styles.aboutHero}>
        <div className={styles.container}>
          <h1 className={styles.pageTitle}>About Us</h1>
          <p className={styles.pageSubtitle}>
            Delivering quality coconut products with commitment and care
          </p>
        </div>
      </section>

      <section className={styles.aboutSection}>
        <div className={styles.container}>
          <div className={styles.contentGrid}>
            <div className={styles.contentBlock}>
              <h2 className={styles.sectionTitle}>Our Story</h2>
              <p>
                Founded with a vision to bring premium coconut-based products to the market, 
                Coconut Products Co. has been serving businesses and consumers for over a decade. 
                We started with a simple belief: quality and sustainability go hand in hand.
              </p>
              <p>
                Today, we are one of the leading suppliers of coconut products, offering a wide 
                range of items from organic coconut oil to eco-friendly by-products. Our commitment 
                to excellence and customer satisfaction drives everything we do.
              </p>
            </div>
            <div className={styles.imageBlock}>
              <img 
                src="/images/about-coconut-farm.jpeg" 
                alt="Coconut Farm"
                className={styles.image}
              />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.valuesSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Values</h2>
          <div className={styles.valuesGrid}>
            <div className={styles.valueCard}>
              <h3>Quality First</h3>
              <p>
                We never compromise on quality. Every product undergoes rigorous quality checks 
                to ensure it meets our high standards before reaching our customers.
              </p>
            </div>
            <div className={styles.valueCard}>
              <h3>Sustainability</h3>
              <p>
                We are committed to sustainable practices that protect the environment while 
                supporting local farming communities and ensuring long-term viability.
              </p>
            </div>
            <div className={styles.valueCard}>
              <h3>Customer Focus</h3>
              <p>
                Our customers are at the heart of everything we do. We strive to understand 
                their needs and deliver solutions that exceed expectations.
              </p>
            </div>
            <div className={styles.valueCard}>
              <h3>Innovation</h3>
              <p>
                We continuously invest in research and development to improve our processes 
                and introduce new, innovative coconut-based products to the market.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.qualitySection}>
        <div className={styles.container}>
          <div className={styles.qualityContent}>
            <h2 className={styles.sectionTitle}>Quality Assurance</h2>
            <p className={styles.qualityDescription}>
              Our production facilities follow strict quality control measures and industry 
              standards. All our products are tested for purity, quality, and safety. We 
              maintain certifications and work with certified partners to ensure consistent 
              quality across all our product lines.
            </p>
            <div className={styles.qualityPoints}>
              <div className={styles.qualityPoint}>
                <span className={styles.checkIcon}>✓</span>
                <span>ISO Certified Processes</span>
              </div>
              <div className={styles.qualityPoint}>
                <span className={styles.checkIcon}>✓</span>
                <span>Regular Quality Testing</span>
              </div>
              <div className={styles.qualityPoint}>
                <span className={styles.checkIcon}>✓</span>
                <span>Traceable Supply Chain</span>
              </div>
              <div className={styles.qualityPoint}>
                <span className={styles.checkIcon}>✓</span>
                <span>Hygienic Processing Facilities</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

