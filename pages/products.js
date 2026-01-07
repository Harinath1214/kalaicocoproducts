import { useState } from 'react';
import Head from 'next/head';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import styles from '../styles/Products.module.css';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(products.map(product => product.category))];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(product => product.category === selectedCategory);

  return (
    <>
      <Head>
        <title>Products - Coconut Products Co.</title>
        <meta name="description" content="Browse our wide range of coconut-based products including coconut oil, copra, coconut shells, husk, and more." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <section className={styles.productsHero}>
        <div className={styles.container}>
          <h1 className={styles.pageTitle}>Our Products</h1>
          <p className={styles.pageSubtitle}>
            Premium quality coconut-based products for your business needs
          </p>
        </div>
      </section>

      <section className={styles.productsSection}>
        <div className={styles.container}>
          <div className={styles.filterBar}>
            <span className={styles.filterLabel}>Filter by Category:</span>
            <div className={styles.filterButtons}>
              {categories.map((category) => (
                <button
                  key={category}
                  className={`${styles.filterBtn} ${selectedCategory === category ? styles.active : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.productsGrid}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className={styles.noProducts}>
              <p>No products found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

