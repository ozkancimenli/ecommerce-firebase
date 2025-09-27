# React E-Commerce with Firebase

This project is a complete **React E-Commerce App** integrated with **Firebase** for authentication, product management, and order handling.  
It extends a basic e-commerce setup by replacing the FakeStore API with **Firestore** and managing user accounts, carts, and orders through Firebase services.

---

## 🚀 Features

- **Firebase Authentication**
  - Email & password registration / login
  - Logout
  - User document creation in Firestore
- **User Management**
  - Profile page with editable name & address
  - Delete account (removes both Firestore document and Auth account)
- **Product Management**
  - CRUD operations on Firestore products
  - Admin-like **Products page** and **Product edit form**
  - `SeedProducts` page to bulk insert 100 fake products
- **Shop & Cart**
  - Public Shop page listing products from Firestore
  - Add / remove items to cart
  - Cart total calculation
- **Orders**
  - Checkout → creates new order in Firestore
  - Orders list (user history)
  - Order detail page with breakdown of items
- **Protected Routes**
  - Profile, Cart, Orders, Products, Shop are accessible only after login
- **UI**
  - Styled with plain CSS modules (responsive grid for Shop and Products)
  - Clean navbar with routing

---

## 🛠️ Tech Stack

- **React + TypeScript + Vite**
- **React Router v6**
- **Firebase**
  - Authentication
  - Firestore
- **Context API**
  - `AuthContext` & `CartContext`

---

## 📂 Project Structure

```txt
src/
├── App.tsx
├── App.css
├── index.css
├── main.tsx
├── styles.css
├── assets/
│   └── react.svg
├── components/
│   ├── ProductCard.css
│   ├── ProductCard.tsx
│   └── ProductForm.tsx
├── context/
│   ├── AuthContext.tsx
│   ├── AuthProvider.tsx
│   ├── CartContext.tsx
│   ├── CartProvider.tsx
│   ├── useAuth.ts
│   └── useCart.ts
├── data/
│   └── productsSeed.ts
├── firebase/
│   ├── auth.ts
│   ├── firebaseConfig.ts
│   ├── orders.ts
│   ├── products.ts
│   └── users.ts
├── pages/
│   ├── Cart.tsx
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Orders.css
│   ├── Orders.tsx
│   ├── OrderDetail.tsx
│   ├── ProductEdit.tsx
│   ├── Products.tsx
│   ├── Profile.tsx
│   ├── Register.tsx
│   ├── SeedProducts.tsx
│   ├── Shop.css
│   └── Shop.tsx
├── routes/
│   ├── ProtectedRoute.tsx
│   └── router.tsx
└── types.ts
```

---

## 📸 Screenshots (placeholders)

> You can replace these with actual screenshots after running the app:

- ![Home page](docs/home.png)
- ![Shop page](docs/shop.png)
- ![Cart page](docs/cart.png)
- ![Orders page](docs/orders.png)

---

## ▶️ Usage

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Create `.env` file** with Firebase config:

   ```env
   VITE_FIREBASE_API_KEY=xxxx
   VITE_FIREBASE_AUTH_DOMAIN=xxxx
   VITE_FIREBASE_PROJECT_ID=xxxx
   VITE_FIREBASE_STORAGE_BUCKET=xxxx
   VITE_FIREBASE_MESSAGING_SENDER_ID=xxxx
   VITE_FIREBASE_APP_ID=xxxx
   ```

3. **Run development server**

   ```bash
   npm run dev
   ```

4. **Seeding Products (Optional)**  
   - Log in → go to `/seed` → click **Seed Products** → inserts 100 fake products into Firestore.  

---

## ✅ Future Improvements

- Role-based admin dashboard
- Payment integration (Stripe / PayPal)
- Enhanced responsive design
- Image upload for products
