# BookNest – Online Bookstore

BookNest is a frontend-only React app for an online bookstore. Users can browse books, filter and sort them, view book details, keep a wishlist, manage a shopping cart, check out with a dummy payment, and see their past orders. Registration and login are simulated in the browser.

There is no backend, database, real authentication, payment gateway or order tracking. Book and category data comes from local JSON files, and the cart, wishlist, users, addresses and orders are saved in `localStorage`.

## Features

| Page | What it does |
| --- | --- |
| Home | Logo and nav (Home, Browse Books, Categories menu), search bar, promo banner with Browse Books button, featured books, category tiles |
| Browse Books | Reusable book cards (cover, title, author, rating, price, Add to Cart, wishlist heart); category, price and rating filters; sort by Popular, price, rating or newest; search by title or author; pagination |
| Book Details | Cover, title, author, description, rating, category, price, publisher, language, pages; quantity +/−; Add to Cart, Buy Now, Add to Wishlist; "You May Also Like" |
| Register | Full Name, Email, Password, Confirm Password with validation and a success message |
| Login | Email and Password with validation and an error for wrong credentials; shows the user's name in the header; Logout |
| Wishlist | Saved books with remove and Add to Cart; live count in the header |
| Cart | Quantity +/−, remove a book, clear the cart; subtotal, discount, delivery charge and final amount |
| Checkout | Step 1: save and pick a delivery address (Full Name, Mobile, House/Flat, Street/Area, City, State, PIN Code). Step 2: pick Card, UPI or Cash on Delivery. Order summary with Place Order |
| Order Confirmation | "Order Placed Successfully!", dummy order ID, ordered books, total, Continue Shopping; the cart is cleared |
| My Orders | Past orders with order ID, date, item count and total, plus View Details |
| My Account | Profile details and quick stats (orders, wishlist, cart, total spent) |

The header shows the cart's item count and total on every page, and clicking the cart icon opens a mini cart.

## Tech stack

- React 19 with functional components and hooks (`useState`, `useEffect`, `useContext`, `useMemo`, `useCallback`)
- React Router 7
- Context API for auth, cart, wishlist, orders and toast messages
- `localStorage` for persistence
- Vite 6
- ESLint 9 (flat config)
- Plain CSS with custom properties, no UI library

## Prerequisites

- Node.js 18 or later
- npm 9 or later

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Builds the app into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint |

## Demo login

Register a new account, or use the demo account:

- Email: `demo@booknest.com`
- Password: `Demo@123`

Checkout, Order Confirmation, My Orders and My Account need you to be logged in; you're sent to Login and brought back afterwards.

For the dummy card payment, any 16-digit number (e.g. `4111 1111 1111 1111`), a future expiry and any 3-digit CVV will work.

## Folder structure

```
├── public/
│   └── favicon.svg
├── src/
│   ├── components/          Reusable UI
│   │   ├── Header.jsx, Footer.jsx, Logo.jsx
│   │   ├── SearchBar.jsx, MiniCart.jsx
│   │   ├── BookCard.jsx, BookCover.jsx, Rating.jsx, Price.jsx, WishlistButton.jsx
│   │   ├── QuantitySelector.jsx, CartSummary.jsx, Stepper.jsx
│   │   ├── FormFields.jsx, AuthLayout.jsx, BookStack.jsx
│   │   ├── AccountSidebar.jsx, Breadcrumbs.jsx, Pagination.jsx, EmptyState.jsx
│   │   ├── ProtectedRoute.jsx, ScrollToTop.jsx
│   │   └── Icon.jsx
│   ├── context/             Global state: a *Context.js (context + hook) and a *Provider.jsx for each area
│   │   ├── AuthContext.js, AuthProvider.jsx
│   │   ├── CartContext.js, CartProvider.jsx
│   │   ├── WishlistContext.js, WishlistProvider.jsx
│   │   ├── OrderContext.js, OrderProvider.jsx
│   │   ├── ToastContext.js, ToastProvider.jsx
│   │   └── AppProviders.jsx
│   ├── data/                Dummy JSON data
│   │   ├── books.json
│   │   └── categories.json
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   ├── useFormState.js
│   │   └── useDropdown.js
│   ├── pages/               One component per route
│   ├── styles/              base.css, layout.css, components.css, pages.css
│   ├── utils/
│   │   ├── books.js         Catalogue lookups
│   │   ├── pricing.js       Bill calculation
│   │   ├── validation.js    Form validation
│   │   ├── format.js        Price, date and text helpers
│   │   └── constants.js     States, payment methods, storage keys
│   ├── App.jsx              Routes
│   └── main.jsx             Entry point
├── index.html
├── eslint.config.js
├── vite.config.js
└── package.json
```

Book covers are drawn with CSS from the colours in `books.json`, so no image files are needed.

## Routes

| Path | Page | Login needed |
| --- | --- | --- |
| `/` | Home | No |
| `/books` | Browse Books (`?q=`, `?category=`, `?sort=`, `?maxPrice=`, `?rating=`, `?page=`) | No |
| `/books/:bookId` | Book Details | No |
| `/login` | Login | No |
| `/register` | Register | No |
| `/wishlist` | Wishlist | No |
| `/cart` | Cart | No |
| `/checkout` | Checkout | Yes |
| `/order-confirmation/:orderId` | Order Confirmation | Yes |
| `/orders` | My Orders | Yes |
| `/account` | My Account | Yes |

Browse filters are kept in the URL, so a filtered list survives a refresh and can be linked to.

## Billing rules

All totals come from `calculateTotals` in `src/utils/pricing.js`:

- **Subtotal** = price × quantity, summed over the cart
- **Discount** = 10% of the subtotal when it is ₹999 or more
- **Delivery** = free when the subtotal is ₹499 or more, otherwise ₹49
- **Final amount** = subtotal − discount + delivery

The limits are constants at the top of that file.

## Saved data

| `localStorage` key | Contents |
| --- | --- |
| `booknest_users` | Registered users (demo only, passwords are stored as plain text) |
| `booknest_current_user` | The logged-in user |
| `booknest_cart` | Book ids and quantities |
| `booknest_wishlist` | Wishlisted book ids |
| `booknest_addresses` | Saved delivery addresses per user |
| `booknest_orders` | Placed orders |

To reset the app, clear the site's storage in the browser's developer tools.

## End-to-end check

1. Open the Home page.
2. Browse, search, filter and sort books.
3. Open a book's details.
4. Register or log in.
5. Add books to the wishlist and the cart.
6. Change quantities in the cart.
7. Go to checkout and add a delivery address.
8. Pick a payment method and place the order.
9. Check the confirmation page, then find the order under My Orders.
