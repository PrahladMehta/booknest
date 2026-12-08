const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MOBILE_PATTERN = /^[6-9]\d{9}$/;
const PINCODE_PATTERN = /^[1-9]\d{5}$/;
const UPI_PATTERN = /^[\w.-]{2,}@[a-zA-Z]{2,}$/;

export const isValidEmail = (email) => EMAIL_PATTERN.test(email.trim());

export const hasErrors = (errors) => Object.values(errors).some(Boolean);

export function validateRegistration({ fullName, email, password, confirmPassword }) {
  const errors = {};

  if (!fullName.trim()) errors.fullName = 'Please enter your full name.';
  else if (fullName.trim().length < 3) errors.fullName = 'Name should be at least 3 characters.';

  if (!email.trim()) errors.email = 'Please enter your email address.';
  else if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';

  if (!password) errors.password = 'Please create a password.';
  else if (password.length < 6) errors.password = 'Password must be at least 6 characters.';

  if (!confirmPassword) errors.confirmPassword = 'Please confirm your password.';
  else if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match.';

  return errors;
}

export function validateLogin({ email, password }) {
  const errors = {};

  if (!email.trim()) errors.email = 'Please enter your email address.';
  else if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';

  if (!password) errors.password = 'Please enter your password.';

  return errors;
}

export function validateAddress({ fullName, mobile, house, street, city, state, pincode }) {
  const errors = {};

  if (!fullName.trim()) errors.fullName = 'Please enter the full name.';
  if (!mobile.trim()) errors.mobile = 'Please enter a mobile number.';
  else if (!MOBILE_PATTERN.test(mobile)) errors.mobile = 'Enter a valid 10-digit mobile number.';
  if (!house.trim()) errors.house = 'Please enter the house or flat number.';
  if (!street.trim()) errors.street = 'Please enter the street or area.';
  if (!city.trim()) errors.city = 'Please enter the city.';
  if (!state) errors.state = 'Please select a state.';
  if (!pincode.trim()) errors.pincode = 'Please enter the PIN code.';
  else if (!PINCODE_PATTERN.test(pincode)) errors.pincode = 'Enter a valid 6-digit PIN code.';

  return errors;
}

function isExpiryValid(expiry) {
  const match = /^(\d{2})\/(\d{2})$/.exec(expiry);
  if (!match) return false;

  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  if (month < 1 || month > 12) return false;

  // A card is valid until the last day of its expiry month.
  const firstDayAfterExpiry = new Date(year, month, 1);
  return firstDayAfterExpiry > new Date();
}

export function validatePayment(method, { cardName, cardNumber, expiry, cvv, upiId }) {
  const errors = {};

  if (method === 'card') {
    if (!cardName.trim()) errors.cardName = 'Please enter the name on the card.';
    if (cardNumber.replace(/\s/g, '').length !== 16) errors.cardNumber = 'Enter a 16-digit card number.';
    if (!expiry) errors.expiry = 'Enter the expiry date.';
    else if (!isExpiryValid(expiry)) errors.expiry = 'Enter a valid future date (MM/YY).';
    if (!/^\d{3}$/.test(cvv)) errors.cvv = 'Enter the 3-digit CVV.';
  }

  if (method === 'upi') {
    if (!upiId.trim()) errors.upiId = 'Please enter your UPI ID.';
    else if (!UPI_PATTERN.test(upiId.trim())) errors.upiId = 'Enter a valid UPI ID, e.g. name@okbank.';
  }

  return errors;
}
