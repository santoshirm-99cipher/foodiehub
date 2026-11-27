# FoodieHub — Online Food Ordering & Management System

A college full-stack demo built with HTML, CSS, JavaScript, Node.js, Express and MongoDB Atlas. This upgraded package includes customer ordering features and an admin management area.

## Features included

### Customer
- Responsive homepage and full menu with 26 seeded dishes across 7 categories, each with its own local dish image
- Search by dish name or description, category and veg/non-veg filters, price sorting
- Food detail popup with customer reviews (one review per customer per dish)
- Cart quantity controls, remove item, subtotal, delivery fee and checkout
- Coupon codes: `SAVE10`, `WELCOME50`, `FREESHIP` (minimums/limits shown on Offers page)
- Customer registration/login with hashed passwords and JWT auth
- Profile editing (name, phone, default address)
- Favourites/wishlist stored in MongoDB
- COD order placement, order history, status timeline, pending-order cancellation and reorder
- Order status refresh every 30 seconds on My Orders
- Help/FAQ and support ticket submission

### Admin
- Dashboard counts, order list and status management
- Menu item create/edit/delete (name, price, category, description, image), featured selection, inventory stock and availability controls
- Category creation
- Customer directory, low-stock count, best sellers, order status and daily sales reports
- Customer support inbox with ticket status updates

## Setup

1. Install Node.js LTS and MongoDB Atlas.
2. In this folder, create `.env` from `.env.example`.
3. Set your own `MONGODB_URI`, a long random `JWT_SECRET`, and a strong `ADMIN_PASSWORD`. Never share `.env` or connection strings.
4. In Atlas, create a database user and add your current public IP in Network Access.
5. In terminal from the project folder:

```powershell
npm.cmd install
npm.cmd run seed
npm.cmd start
```

6. Open `http://localhost:3000`.

The seed script creates/updates all 26 demo foods and categories, refreshes their local image paths, and syncs the admin account to the `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env`. It preserves existing stock/availability values. Run the seed command after installing this upgrade so the database receives the corrected food images and administrator credentials.

## Admin login

Use the `ADMIN_EMAIL` and `ADMIN_PASSWORD` values from your `.env` file. The defaults in `.env.example` are examples only; change them before using the app.

## Demo limitations

- Payment is Cash on Delivery only; no payment gateway is connected.
- Order tracking displays database status updates; it is not GPS/live courier tracking.
- Coupons are demo rules, not a payment/marketing provider integration.
- Support tickets are stored in MongoDB; email notifications are not configured.
- The 26 menu dish images are included locally in `public/images/foods`, so menu photos do not depend on external image sites. Google Fonts are optional and fall back to system fonts.
- Use this as a learning/college project, not a production food delivery service without further security, validation, testing and operational work.
