# Aleyna Clothing Website - Backend API

Production-ready Node.js & Express RESTful API backend for the **Aleyna Clothing** website, architected specifically to support both the **Customer Side** and the **Admin Side** without requiring any frontend code changes.

---

## 📋 Features

- **MongoDB Atlas Integration**: Pre-configured with Mongoose and MongoDB Atlas database credentials.
- **Authentication & Authorization**:
  - JWT-based authentication for Customers & Administrators.
  - Role-based route access (`customer`, `admin`, `Super Administrator`).
  - Customer registration, login, and profile/shipping address management.
  - Admin login matching the admin interface.
- **Product Management**:
  - Full CRUD operations matching the Admin `AddProductPage` and `ProductsPage`.
  - Filtering by category, collection, search keywords, and sorting (A-Z, Z-A, Price Low-High, Price High-Low).
  - Support for multi-size, color swatches, stock quantities, materials, model stats, care, and shipping instructions.
  - Bestseller and new arrival listings.
- **Categories & Collections**:
  - Category CRUD matching `CategoriesPage` and `AddCategoryPage`.
  - Collections CRUD matching `CollectionsPage` and `AddCollectionPage`.
- **Order Management & Checkout**:
  - Multi-step checkout order placement (Information, Shipping, Payment, Confirmation).
  - Customer order tracking (`my-orders`).
  - Admin order dashboard with status transitions (`Pending` ➔ `Processing` ➔ `Delivering` ➔ `Shipped` ➔ `Completed` ➔ `Cancelled` ➔ `Refunded`).
  - Delivery service (`FDR`) & tracking ID (`LK-9292-FDR`) updates.
- **Returns & Claims**:
  - Return claims management matching `ReturnsPage` and `ReturnDetailPage`.
  - Status tracking (`Awaiting Product`, `Inspecting`, `Completed`, `Rejected`).
- **Cart & Wishlist**:
  - Persistent server-backed cart operations with size and color variants.
  - Wishlist support.
- **Admin Dashboard Analytics**:
  - Total sales revenue, total orders count, total products count, total customers count, and recent orders summary.
- **File Uploads**:
  - Multipart image uploads for product and category images via Multer.
- **Database Seeder**:
  - Pre-populates the database with real catalog products, categories, collections, test accounts, sample orders, and sample returns.

---

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB Atlas (Mongoose ODM)
- **Security**: JWT (`jsonwebtoken`), Password Hashing (`bcryptjs`), CORS
- **File Handling**: Multer
- **Logging**: Morgan

---

## 🗄️ Database Setup (MongoDB Atlas)

The backend is pre-configured with the credentials from your MongoDB Atlas cluster:

- **Username**: `lynexstudios_db_user`
- **Password**: `v398Mr921y7a0rsr`
- **Cluster**: `Cluster0`

In your `backend/.env` file:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://lynexstudios_db_user:v398Mr921y7a0rsr@cluster0.mongodb.net/aleyna_clothing?retryWrites=true&w=majority
JWT_SECRET=aleyna_clothing_secret_key_2026_super_secure_auth
JWT_EXPIRE=30d
```

> **Note on MongoDB Atlas Connection:**
> In MongoDB Atlas, when you click **"Choose a connection method"** ➔ **"Drivers (Node.js)"**, Atlas displays the full cluster URI (e.g., `mongodb+srv://lynexstudios_db_user:v398Mr921y7a0rsr@cluster0.xxxxx.mongodb.net/aleyna_clothing?retryWrites=true&w=majority`).
> If your cluster has a shard identifier like `.abcde.mongodb.net`, paste that full URI into `.env`.
> Also verify in **Atlas ➔ Network Access** that your current IP address (or `0.0.0.0/0` for universal access) is allowed.

---

## 🚀 Installation & Running

### 1. Install Dependencies
Navigate into the `backend` folder and run:
```bash
cd backend
npm install
```

### 2. Seed Initial Database Data (Optional but Recommended)
Run the seeder script to populate initial categories, collections, products, test orders, and admin credentials:
```bash
npm run seed
```

To wipe the database:
```bash
npm run seed:destroy
```

### 3. Start the Server
- **Development Mode** (with auto-reload):
  ```bash
  npm run dev
  ```
- **Production Mode**:
  ```bash
  npm start
  ```

Server will run on: `http://localhost:5000`

---

## 📡 API Endpoints Reference

### 1. Auth (`/api/auth`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register customer account |
| POST | `/api/auth/login` | Public | Customer login (returns JWT token) |
| POST | `/api/auth/admin-login` | Public | Admin login (returns admin user & token) |
| GET | `/api/auth/me` | Private | Get authenticated user info |
| PUT | `/api/auth/profile` | Private | Update name, phone, and addresses |

### 2. Products (`/api/products`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/products` | Public | List products (queries: `category`, `collection`, `search`, `sort`, `status`, `page`, `limit`) |
| GET | `/api/products/bestsellers` | Public | List bestseller products |
| GET | `/api/products/:id` | Public | Get single product by Mongo ID or code |
| POST | `/api/products` | Admin | Create new product |
| PUT | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |
| POST | `/api/products/bulk-delete` | Admin | Delete multiple products by IDs |

### 3. Categories (`/api/categories`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/categories` | Public | List all categories |
| GET | `/api/categories/:id` | Public | Get category details |
| POST | `/api/categories` | Admin | Create category |
| PUT | `/api/categories/:id` | Admin | Update category |
| DELETE | `/api/categories/:id` | Admin | Delete category |

### 4. Collections (`/api/collections`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/collections` | Public | List all collections |
| GET | `/api/collections/:id` | Public | Get collection details |
| POST | `/api/collections` | Admin | Create collection |
| PUT | `/api/collections/:id` | Admin | Update collection |
| DELETE | `/api/collections/:id` | Admin | Delete collection |

### 5. Orders (`/api/orders`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/orders` | Public/Auth | Place new order (checkout) |
| GET | `/api/orders/my-orders` | Private | Get customer's orders |
| GET | `/api/orders` | Admin | List all orders with filters & pagination |
| GET | `/api/orders/:id` | Public/Auth | Get order details by ID or `orderNumber` |
| PUT | `/api/orders/:id/status` | Admin | Update order status & payment status |
| PUT | `/api/orders/:id/tracking`| Admin | Update delivery service and tracking ID |

### 6. Returns (`/api/returns`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/returns` | Public/Auth | Submit return claim |
| GET | `/api/returns` | Admin | List all return claims |
| GET | `/api/returns/:id` | Admin | Get return claim details |
| PUT | `/api/returns/:id/status`| Admin | Update return inspection status |

### 7. Cart (`/api/cart`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/cart` | Public/Auth | Get cart items, count & subtotal |
| POST | `/api/cart/add` | Public/Auth | Add product variant to cart |
| PUT | `/api/cart/update` | Public/Auth | Increase/decrease item quantity |
| DELETE | `/api/cart/remove/:key` | Public/Auth | Remove item by key |
| DELETE | `/api/cart/clear` | Public/Auth | Clear cart |

### 8. Dashboard (`/api/dashboard`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/dashboard/stats` | Admin | Total revenue, orders, products, customers, and recent orders |

### 9. Media Upload (`/api/upload`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/upload` | Public/Admin | Upload single file (`image`) |
| POST | `/api/upload/multiple` | Public/Admin | Upload multiple files (`images`) |

---

## 👥 Default Seed Accounts

- **Admin Account**:
  - Email: `admin@aleyna.com`
  - Password: `adminpassword123`
  - Role: `Super Administrator`
- **Customer Account**:
  - Email: `vinodchand@gmail.com`
  - Password: `customerpassword123`
  - Role: `customer`

