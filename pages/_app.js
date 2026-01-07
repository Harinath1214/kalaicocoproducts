import { CartProvider } from '../context/CartContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/globals.css';

function MyApp({ Component, pageProps }) {
  return (
    <CartProvider>
      <Header />
      <main style={{ minHeight: 'calc(100vh - 200px)' }}>
        <Component {...pageProps} />
      </main>
      <Footer />
    </CartProvider>
  );
}

export default MyApp;

