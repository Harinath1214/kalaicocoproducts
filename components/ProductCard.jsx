import { useCart } from '../context/CartContext';
import styles from '../styles/ProductCard.module.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, 1);
  };

  const getStockStatus = (stock) => {
    if (stock > 500) return { status: 'In Stock', className: styles.inStock };
    if (stock > 100) return { status: 'Low Stock', className: styles.lowStock };
    return { status: 'Out of Stock', className: styles.outOfStock };
  };

  const stockInfo = getStockStatus(product.stock);

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img 
          src={product.image || '/images/placeholder.jpg'} 
          alt={product.name}
          className={styles.image}
        />
        <span className={`${styles.stockBadge} ${stockInfo.className}`}>
          {stockInfo.status}
        </span>
      </div>
      
      <div className={styles.cardContent}>
        <h3 className={styles.productName}>{product.name}</h3>
        <p className={styles.productDescription}>{product.description}</p>
        
        <div className={styles.priceSection}>
          <span className={styles.price}>
            ₹{product.price.toLocaleString()}
          </span>
          <span className={styles.unit}>/{product.unit}</span>
        </div>
        
        <div className={styles.stockInfo}>
          <span>Available: As per your requirement</span>
        </div>
        
        <button
          className={`${styles.addToCartBtn} ${product.stock === 0 ? styles.disabled : ''}`}
          onClick={handleAddToCart}
          disabled={product.stock === 0}
        >
          {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

