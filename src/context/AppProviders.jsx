import AuthProvider from './AuthProvider';
import CartProvider from './CartProvider';
import OrderProvider from './OrderProvider';
import ToastProvider from './ToastProvider';
import WishlistProvider from './WishlistProvider';

export default function AppProviders({ children }) {
  return (
    <ToastProvider>
      <AuthProvider>
        <WishlistProvider>
          <CartProvider>
            <OrderProvider>{children}</OrderProvider>
          </CartProvider>
        </WishlistProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
