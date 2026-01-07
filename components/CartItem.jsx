import { useCart } from '../context/CartContext';
import { FiPlus, FiMinus, FiTrash2 } from 'react-icons/fi';
import styles from '../styles/CartItem.module.css';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleIncrease = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    } else {
      removeFromCart(item.id);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  const itemTotal = item.price * item.quantity;

  return (
    <div className={styles.cartItem}>
      <div className={styles.itemImage}>
        <img 
          src={item.image || '/images/placeholder.jpg'} 
          alt={item.name}
        />
      </div>
      
      <div className={styles.itemDetails}>
        <h3 className={styles.itemName}>{item.name}</h3>
        <p className={styles.itemPrice}>₹{item.price.toLocaleString()}/{item.unit}</p>
      </div>

      <div className={styles.quantityControls}>
        <button 
          className={styles.quantityBtn}
          onClick={handleDecrease}
          aria-label="Decrease quantity"
        >
          <FiMinus />
        </button>
        <span className={styles.quantity}>{item.quantity}</span>
        <button 
          className={styles.quantityBtn}
          onClick={handleIncrease}
          aria-label="Increase quantity"
        >
          <FiPlus />
        </button>
      </div>

      <div className={styles.itemTotal}>
        <span className={styles.totalPrice}>₹{itemTotal.toLocaleString()}</span>
      </div>

      <button 
        className={styles.removeBtn}
        onClick={handleRemove}
        aria-label="Remove item"
      >
        <FiTrash2 />
      </button>
    </div>
  );
};

export default CartItem;

