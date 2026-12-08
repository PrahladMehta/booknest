import { useCallback, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../utils/constants';
import { OrderContext } from './OrderContext';

const generateOrderId = () => {
  const timePart = Date.now().toString().slice(-6);
  const randomPart = Math.floor(100 + Math.random() * 900);
  return `BN${timePart}${randomPart}`;
};

export default function OrderProvider({ children }) {
  const [orders, setOrders] = useLocalStorage(STORAGE_KEYS.orders, []);

  const placeOrder = useCallback(
    ({ userEmail, lineItems, totals, address, payment }) => {
      const order = {
        id: generateOrderId(),
        userEmail,
        placedAt: new Date().toISOString(),
        status: 'Confirmed',
        // Keep a snapshot of each book so old orders still read correctly if the catalogue changes.
        items: lineItems.map(({ bookId, title, author, price, quantity, cover }) => ({
          bookId,
          title,
          author,
          price,
          quantity,
          cover,
        })),
        totals,
        address,
        payment,
      };

      setOrders((prev) => [order, ...prev]);
      return order;
    },
    [setOrders],
  );

  const getOrdersForUser = useCallback((email) => orders.filter((order) => order.userEmail === email), [orders]);

  const getOrderById = useCallback((orderId) => orders.find((order) => order.id === orderId), [orders]);

  const value = useMemo(
    () => ({ placeOrder, getOrdersForUser, getOrderById }),
    [placeOrder, getOrdersForUser, getOrderById],
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}
