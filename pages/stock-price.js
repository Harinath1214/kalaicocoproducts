import { useState } from 'react';
import Head from 'next/head';
import { products } from '../data/products';
import styles from '../styles/StockPrice.module.css';

export default function StockPrice() {
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  const getAvailabilityStatus = (stock) => {
    if (stock > 500) return { status: 'In Stock', className: styles.inStock };
    if (stock > 100) return { status: 'Low Stock', className: styles.lowStock };
    return { status: 'Out of Stock', className: styles.outOfStock };
  };

  const sortedProducts = [...products].sort((a, b) => {
    let aVal, bVal;
    
    switch (sortBy) {
      case 'name':
        aVal = a.name.toLowerCase();
        bVal = b.name.toLowerCase();
        break;
      case 'stock':
        aVal = a.stock;
        bVal = b.stock;
        break;
      case 'price':
        aVal = a.price;
        bVal = b.price;
        break;
      default:
        return 0;
    }

    if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  return (
    <>
      <Head>
        <title>View Stock & Price - Coconut Products Co.</title>
        <meta name="description" content="View current stock levels and pricing for all our coconut-based products." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <section className={styles.stockHero}>
        <div className={styles.container}>
          <h1 className={styles.pageTitle}>Stock & Price List</h1>
          <p className={styles.pageSubtitle}>
            Current inventory and pricing information for all products
          </p>
        </div>
      </section>

      <section className={styles.stockSection}>
        <div className={styles.container}>
          <div className={styles.tableWrapper}>
            <table className={styles.stockTable}>
              <thead>
                <tr>
                  <th 
                    className={`${styles.sortable} ${sortBy === 'name' ? styles.active : ''}`}
                    onClick={() => handleSort('name')}
                  >
                    Product Name {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
                  </th>
                  <th 
                    className={`${styles.sortable} ${sortBy === 'stock' ? styles.active : ''}`}
                    onClick={() => handleSort('stock')}
                  >
                    Availability {sortBy === 'stock' && (sortOrder === 'asc' ? '↑' : '↓')}
                  </th>
                  <th 
                    className={`${styles.sortable} ${sortBy === 'price' ? styles.active : ''}`}
                    onClick={() => handleSort('price')}
                  >
                    Price per Unit {sortBy === 'price' && (sortOrder === 'asc' ? '↑' : '↓')}
                  </th>
                  <th>Availability Status</th>
                </tr>
              </thead>
              <tbody>
                {sortedProducts.map((product) => {
                  const availability = getAvailabilityStatus(product.stock);
                  return (
                    <tr key={product.id}>
                      <td className={styles.productName}>{product.name}</td>
                      <td>As per your requirement</td>
                      <td className={styles.price}>₹{product.price.toLocaleString()}/{product.unit}</td>
                      <td>
                        <span className={`${styles.statusBadge} ${availability.className}`}>
                          {availability.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className={styles.mobileCards}>
            {sortedProducts.map((product) => {
              const availability = getAvailabilityStatus(product.stock);
              return (
                <div key={product.id} className={styles.stockCard}>
                  <h3 className={styles.cardTitle}>{product.name}</h3>
                  <div className={styles.cardRow}>
                    <span className={styles.cardLabel}>Availability:</span>
                    <span>As per your requirement</span>
                  </div>
                  <div className={styles.cardRow}>
                    <span className={styles.cardLabel}>Price per Unit:</span>
                    <span className={styles.price}>₹{product.price.toLocaleString()}/{product.unit}</span>
                  </div>
                  <div className={styles.cardRow}>
                    <span className={styles.cardLabel}>Status:</span>
                    <span className={`${styles.statusBadge} ${availability.className}`}>
                      {availability.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

