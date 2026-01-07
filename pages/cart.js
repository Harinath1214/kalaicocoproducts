import { useRouter } from 'next/router';
import { useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { FiPrinter, FiDownload, FiX } from 'react-icons/fi';
import styles from '../styles/Cart.module.css';

export default function Cart() {
  const router = useRouter();
  const printRef = useRef(null);
  const [showQRCode, setShowQRCode] = useState(false);
  const { cartItems, getTotalPrice, clearCart } = useCart();

  const handleProceedToPay = () => {
    setShowQRCode(true);
  };

  const handleCloseQRCode = () => {
    setShowQRCode(false);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    const jsPDF = (await import('jspdf')).default;
    const html2canvas = (await import('html2canvas')).default;

    const element = printRef.current;
    if (!element) return;

    // Temporarily hide action buttons and continue shopping link for PDF
    // Show print header for PDF
    const actionButtons = element.querySelector(`.${styles.actionButtons}`);
    const continueShopping = element.querySelector(`.${styles.continueShopping}`);
    const printHeader = element.querySelector(`.${styles.printHeader}`);
    const originalActionDisplay = actionButtons?.style.display;
    const originalShoppingDisplay = continueShopping?.style.display;
    const originalPrintHeaderDisplay = printHeader?.style.display;

    if (actionButtons) actionButtons.style.display = 'none';
    if (continueShopping) continueShopping.style.display = 'none';
    if (printHeader) printHeader.style.display = 'block';

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        windowWidth: element.scrollWidth,
        windowHeight: element.scrollHeight,
      });

      // Restore original display
      if (actionButtons) actionButtons.style.display = originalActionDisplay || '';
      if (continueShopping) continueShopping.style.display = originalShoppingDisplay || '';
      if (printHeader) printHeader.style.display = originalPrintHeaderDisplay || '';

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      const orderId = generateOrderId();
      pdf.save(`Order-Summary-${orderId}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      // Restore original display in case of error
      if (actionButtons) actionButtons.style.display = originalActionDisplay || '';
      if (continueShopping) continueShopping.style.display = originalShoppingDisplay || '';
      if (printHeader) printHeader.style.display = originalPrintHeaderDisplay || '';
    }
  };

  const generateOrderId = () => {
    return `ORD-${Date.now()}`;
  };

  const getCurrentDate = () => {
    return new Date().toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (cartItems.length === 0) {
    return (
      <>
        <Head>
          <title>Cart - Kalai COCO Products</title>
          <meta name="description" content="Your shopping cart" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>

        <section className={styles.cartHero}>
          <div className={styles.container}>
            <h1 className={styles.pageTitle}>Shopping Cart</h1>
          </div>
        </section>

        <section className={styles.emptyCart}>
          <div className={styles.container}>
            <div className={styles.emptyCartContent}>
              <div className={styles.emptyCartIcon}>🛒</div>
              <h2>Your cart is empty</h2>
              <p>Start adding products to your cart to see them here.</p>
              <Link href="/products" className={styles.shopBtn}>
                Browse Products
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const subtotal = getTotalPrice();
  const grandTotal = subtotal;

  return (
    <>
      <Head>
        <title>Cart - Kalai COCO Products</title>
        <meta name="description" content="Your shopping cart" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <section className={styles.cartHero}>
        <div className={styles.container}>
          <h1 className={styles.pageTitle}>Shopping Cart</h1>
          <p className={styles.pageSubtitle}>
            Review your items and proceed to payment
          </p>
        </div>
      </section>

      <section className={styles.cartSection}>
        <div className={styles.container}>
          <div className={styles.cartLayout}>
            <div className={styles.cartItems}>
              <div className={styles.cartHeader}>
                <h2>Cart Items ({cartItems.length})</h2>
                <button className={styles.clearBtn} onClick={clearCart}>
                  Clear Cart
                </button>
              </div>

              {cartItems.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            <div className={styles.cartSummary} ref={printRef}>
              {/* Print-only header */}
              <div className={styles.printHeader}>
                <h2>Kalai COCO Products</h2>
                <p>Kalai Coco Products ( Group of Kamal & Co) Elaayur Main Rd, Semmankoodal, Tamil Nadu 636304</p>
                <p>Phone: +91 9025973435 | Email: contact@kalaicocoproducts.com</p>
                <div className={styles.orderInfo}>
                  <p><strong>Order ID:</strong> {generateOrderId()}</p>
                  <p><strong>Date:</strong> {getCurrentDate()}</p>
                </div>
              </div>

              <h2 className={styles.summaryTitle}>Order Summary</h2>

              {/* Product-wise Order Details */}
              <div className={styles.orderDetailsTable}>
                <table className={styles.detailsTable}>
                  <thead>
                    <tr>
                      <th>Product Name</th>
                      <th>Qty</th>
                      <th>Price per Item</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map((item) => (
                      <tr key={item.id}>
                        <td>{item.name}</td>
                        <td>{item.quantity}</td>
                        <td>₹{item.price.toLocaleString()}/{item.unit}</td>
                        <td>₹{(item.price * item.quantity).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className={styles.summaryDivider}></div>

              <div className={styles.summaryRow}>
                <span>Subtotal:</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>

              <div className={styles.summaryDivider}></div>

              <div className={styles.summaryRow}>
                <span className={styles.totalLabel}>Grand Total:</span>
                <span className={styles.totalAmount}>₹{grandTotal.toLocaleString()}</span>
              </div>

              <div className={styles.actionButtons}>
                <button 
                  className={styles.checkoutBtn}
                  onClick={handleProceedToPay}
                >
                  Proceed to Pay
                </button>

                <button 
                  className={styles.printBtn}
                  onClick={handlePrint}
                >
                  <FiPrinter /> Print Order Summary
                </button>

                <button 
                  className={styles.downloadBtn}
                  onClick={handleDownloadPDF}
                >
                  <FiDownload /> Download PDF
                </button>
              </div>

              <Link href="/products" className={styles.continueShopping}>
                Continue Shopping
              </Link>

              <div className={styles.summaryNote}>
                <p>
                  <strong>Note:</strong> This is a quote request. Our team will contact you 
                  to confirm your order and provide final pricing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QR Code Modal */}
      {showQRCode && (
        <div className={styles.qrModal} onClick={handleCloseQRCode}>
          <div className={styles.qrModalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.qrCloseBtn} onClick={handleCloseQRCode}>
              <FiX />
            </button>
            <h2 className={styles.qrTitle}>Scan to Pay</h2>
            <div className={styles.qrImageContainer}>
              <img 
                src="/images/Payment.jpg" 
                alt="Payment QR Code"
                className={styles.qrImage}
                onError={(e) => {
                  // Try different extensions if first one fails
                  const img = e.target;
                  const extensions = ['.png', '.jpeg', '.JPG', '.PNG', '.jpg'];
                  let currentSrc = img.src;
                  let basePath = currentSrc.replace(/\.(jpg|jpeg|png|JPG|JPEG|PNG)$/i, '');
                  let triedExts = currentSrc.match(/\.(jpg|jpeg|png|JPG|JPEG|PNG)$/i);
                  let currentExt = triedExts ? triedExts[0] : '.jpg';
                  let extIndex = extensions.indexOf(currentExt);
                  if (extIndex < extensions.length - 1) {
                    img.src = basePath + extensions[extIndex + 1];
                  }
                }}
              />
            </div>
            <p className={styles.qrInstruction}>
              Scan this QR code with your payment app to complete the transaction
            </p>
            <p className={styles.qrAmount}>
              Amount: ₹{grandTotal.toLocaleString()}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
