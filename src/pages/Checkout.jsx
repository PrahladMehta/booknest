import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import CartSummary from '../components/CartSummary';
import { SelectField, TextField } from '../components/FormFields';
import Icon from '../components/Icon';
import Stepper from '../components/Stepper';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import useFormState from '../hooks/useFormState';
import useLocalStorage from '../hooks/useLocalStorage';
import { INDIAN_STATES, PAYMENT_METHODS, STORAGE_KEYS } from '../utils/constants';
import { formatAddress, formatPrice } from '../utils/format';
import { hasErrors, validateAddress, validatePayment } from '../utils/validation';

const STEPS = ['Delivery Address', 'Payment', 'Confirmation'];
const EMPTY_ADDRESS = { fullName: '', mobile: '', house: '', street: '', city: '', state: '', pincode: '' };
const EMPTY_PAYMENT = { cardName: '', cardNumber: '', expiry: '', cvv: '', upiId: '' };

const digitsOnly = (value, maxLength) => value.replace(/\D/g, '').slice(0, maxLength);
const formatCardNumber = (value) => digitsOnly(value, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
const formatExpiry = (value) => {
  const digits = digitsOnly(value, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
};

function describePayment(methodId, details) {
  if (methodId === 'card') return `Card ending in ${details.cardNumber.replace(/\s/g, '').slice(-4)}`;
  if (methodId === 'upi') return details.upiId.trim();
  return 'Pay on delivery';
}

export default function Checkout() {
  const { user } = useAuth();
  const { lineItems, totals, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const navigate = useNavigate();

  const [addressBook, setAddressBook] = useLocalStorage(STORAGE_KEYS.addresses, {});
  const savedAddresses = addressBook[user.email] ?? [];

  const [step, setStep] = useState(0);
  const [selectedAddressId, setSelectedAddressId] = useState(savedAddresses[0]?.id ?? null);
  const [showAddressForm, setShowAddressForm] = useState(savedAddresses.length === 0);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const addressForm = useFormState({ ...EMPTY_ADDRESS, fullName: user.fullName });
  const paymentForm = useFormState(EMPTY_PAYMENT);

  // After the order is placed the cart is empty; don't bounce back to /cart in that moment.
  if (lineItems.length === 0 && !orderPlaced) return <Navigate to="/cart" replace />;

  const selectedAddress = savedAddresses.find((address) => address.id === selectedAddressId);

  const handleSaveAddress = (event) => {
    event.preventDefault();
    const errors = validateAddress(addressForm.values);
    if (hasErrors(errors)) {
      addressForm.setErrors(errors);
      return;
    }

    const trimmed = Object.fromEntries(Object.entries(addressForm.values).map(([key, value]) => [key, value.trim()]));
    const newAddress = { id: `addr-${Date.now()}`, ...trimmed };

    setAddressBook((prev) => ({ ...prev, [user.email]: [...(prev[user.email] ?? []), newAddress] }));
    setSelectedAddressId(newAddress.id);
    setShowAddressForm(false);
    addressForm.reset({ ...EMPTY_ADDRESS, fullName: user.fullName });
  };

  const handleRemoveAddress = (addressId) => {
    const remaining = savedAddresses.filter((address) => address.id !== addressId);
    setAddressBook((prev) => ({ ...prev, [user.email]: remaining }));
    if (selectedAddressId === addressId) setSelectedAddressId(remaining[0]?.id ?? null);
    if (remaining.length === 0) setShowAddressForm(true);
  };

  const goToPayment = () => {
    if (!selectedAddress) return;
    setStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePaymentMethodChange = (methodId) => {
    setPaymentMethod(methodId);
    paymentForm.setErrors({});
  };

  const handlePlaceOrder = () => {
    const errors = validatePayment(paymentMethod, paymentForm.values);
    if (hasErrors(errors)) {
      paymentForm.setErrors(errors);
      return;
    }

    const method = PAYMENT_METHODS.find((option) => option.id === paymentMethod);
    const order = placeOrder({
      userEmail: user.email,
      lineItems,
      totals,
      address: selectedAddress,
      payment: { method: method.id, label: method.label, detail: describePayment(method.id, paymentForm.values) },
    });

    setOrderPlaced(true);
    clearCart();
    navigate(`/order-confirmation/${order.id}`, { replace: true });
  };

  return (
    <div className="container page">
      <h1 className="page-title">Checkout</h1>
      <Stepper steps={STEPS} currentStep={step} />

      <div className="two-column">
        {step === 0 ? (
          <section className="panel">
            <div className="panel__header">
              <h2 className="panel__title">
                <Icon name="mapPin" size={20} /> Delivery Address
              </h2>
              {!showAddressForm && (
                <button type="button" className="btn btn--outline btn--sm" onClick={() => setShowAddressForm(true)}>
                  <Icon name="plus" size={16} /> Add New Address
                </button>
              )}
            </div>

            {savedAddresses.length > 0 && (
              <div className="option-list" role="radiogroup" aria-label="Saved addresses">
                {savedAddresses.map((address) => (
                  <label key={address.id} className={`option-card ${selectedAddressId === address.id ? 'is-selected' : ''}`}>
                    <input
                      type="radio"
                      name="address"
                      checked={selectedAddressId === address.id}
                      onChange={() => setSelectedAddressId(address.id)}
                    />
                    <div className="option-card__body">
                      <p className="option-card__title">
                        {address.fullName} <span className="muted">· {address.mobile}</span>
                      </p>
                      <p className="option-card__text">{formatAddress(address)}</p>
                    </div>
                    <button
                      type="button"
                      className="link-btn link-btn--danger"
                      onClick={(event) => {
                        event.preventDefault();
                        handleRemoveAddress(address.id);
                      }}
                    >
                      Remove
                    </button>
                  </label>
                ))}
              </div>
            )}

            {showAddressForm && (
              <form className="address-form" onSubmit={handleSaveAddress} noValidate>
                <h3>{savedAddresses.length > 0 ? 'Add a new address' : 'Where should we deliver your books?'}</h3>
                <div className="form-grid">
                  <TextField
                    id="fullName"
                    label="Full Name"
                    autoComplete="name"
                    value={addressForm.values.fullName}
                    onChange={addressForm.handleChange}
                    error={addressForm.errors.fullName}
                  />
                  <TextField
                    id="mobile"
                    label="Mobile Number"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="10-digit mobile number"
                    value={addressForm.values.mobile}
                    onChange={(event) => addressForm.setField('mobile', digitsOnly(event.target.value, 10))}
                    error={addressForm.errors.mobile}
                  />
                  <TextField
                    id="house"
                    label="House / Flat Number"
                    placeholder="e.g. Flat 302, Sunrise Apartments"
                    value={addressForm.values.house}
                    onChange={addressForm.handleChange}
                    error={addressForm.errors.house}
                  />
                  <TextField
                    id="street"
                    label="Street / Area"
                    placeholder="e.g. MG Road, Indiranagar"
                    value={addressForm.values.street}
                    onChange={addressForm.handleChange}
                    error={addressForm.errors.street}
                  />
                  <TextField
                    id="city"
                    label="City"
                    autoComplete="address-level2"
                    value={addressForm.values.city}
                    onChange={addressForm.handleChange}
                    error={addressForm.errors.city}
                  />
                  <SelectField
                    id="state"
                    label="State"
                    placeholder="Select state"
                    options={INDIAN_STATES}
                    value={addressForm.values.state}
                    onChange={addressForm.handleChange}
                    error={addressForm.errors.state}
                  />
                  <TextField
                    id="pincode"
                    label="PIN Code"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    placeholder="6-digit PIN code"
                    value={addressForm.values.pincode}
                    onChange={(event) => addressForm.setField('pincode', digitsOnly(event.target.value, 6))}
                    error={addressForm.errors.pincode}
                  />
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn btn--primary">
                    Save Address
                  </button>
                  {savedAddresses.length > 0 && (
                    <button
                      type="button"
                      className="btn btn--outline"
                      onClick={() => {
                        setShowAddressForm(false);
                        addressForm.setErrors({});
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            )}
          </section>
        ) : (
          <section className="panel">
            <div className="panel__header">
              <h2 className="panel__title">
                <Icon name="card" size={20} /> Payment Method
              </h2>
              <button type="button" className="link-btn" onClick={() => setStep(0)}>
                Change address
              </button>
            </div>

            <p className="delivering-to">
              <Icon name="mapPin" size={16} />
              <span>
                Delivering to <strong>{selectedAddress.fullName}</strong>, {formatAddress(selectedAddress)}
              </span>
            </p>

            <div className="option-list" role="radiogroup" aria-label="Payment method">
              {PAYMENT_METHODS.map((method) => (
                <label key={method.id} className={`option-card ${paymentMethod === method.id ? 'is-selected' : ''}`}>
                  <input
                    type="radio"
                    name="payment"
                    value={method.id}
                    checked={paymentMethod === method.id}
                    onChange={() => handlePaymentMethodChange(method.id)}
                  />
                  <span className="option-card__icon">
                    <Icon name={method.icon} size={20} />
                  </span>
                  <div className="option-card__body">
                    <p className="option-card__title">{method.label}</p>
                    <p className="option-card__text">{method.description}</p>
                  </div>
                </label>
              ))}
            </div>

            <div className="payment-details">
              {paymentMethod === 'card' && (
                <div className="form-grid">
                  <TextField
                    id="cardName"
                    label="Name on Card"
                    autoComplete="cc-name"
                    className="span-2"
                    value={paymentForm.values.cardName}
                    onChange={paymentForm.handleChange}
                    error={paymentForm.errors.cardName}
                  />
                  <TextField
                    id="cardNumber"
                    label="Card Number"
                    inputMode="numeric"
                    autoComplete="cc-number"
                    placeholder="1234 5678 9012 3456"
                    className="span-2"
                    value={paymentForm.values.cardNumber}
                    onChange={(event) => paymentForm.setField('cardNumber', formatCardNumber(event.target.value))}
                    error={paymentForm.errors.cardNumber}
                  />
                  <TextField
                    id="expiry"
                    label="Expiry (MM/YY)"
                    inputMode="numeric"
                    autoComplete="cc-exp"
                    placeholder="MM/YY"
                    value={paymentForm.values.expiry}
                    onChange={(event) => paymentForm.setField('expiry', formatExpiry(event.target.value))}
                    error={paymentForm.errors.expiry}
                  />
                  <TextField
                    id="cvv"
                    label="CVV"
                    type="password"
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    placeholder="•••"
                    value={paymentForm.values.cvv}
                    onChange={(event) => paymentForm.setField('cvv', digitsOnly(event.target.value, 3))}
                    error={paymentForm.errors.cvv}
                  />
                </div>
              )}

              {paymentMethod === 'upi' && (
                <TextField
                  id="upiId"
                  label="UPI ID"
                  placeholder="yourname@okbank"
                  value={paymentForm.values.upiId}
                  onChange={paymentForm.handleChange}
                  error={paymentForm.errors.upiId}
                />
              )}

              {paymentMethod === 'cod' && (
                <p className="alert alert--info">
                  Please keep {formatPrice(totals.total)} ready. You can pay the delivery partner in cash when your books arrive.
                </p>
              )}

              <p className="dummy-note">
                <Icon name="info" size={16} />
                This is a demo checkout. No real payment is taken, so any dummy details will work (e.g. card 4111 1111 1111 1111).
              </p>
            </div>
          </section>
        )}

        <CartSummary totals={totals} items={lineItems} showHints={false}>
          {step === 0 ? (
            <button type="button" className="btn btn--primary btn--block btn--lg" onClick={goToPayment} disabled={!selectedAddress}>
              Continue to Payment
            </button>
          ) : (
            <button type="button" className="btn btn--primary btn--block btn--lg" onClick={handlePlaceOrder}>
              Place Order · {formatPrice(totals.total)}
            </button>
          )}
          {step === 0 && !selectedAddress && <p className="summary-note">Save or select an address to continue.</p>}
        </CartSummary>
      </div>
    </div>
  );
}
