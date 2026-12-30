# FoodFlow – Food Delivery & Order Management System

FoodFlow is a food delivery web application that I built to practice full-stack development and understand how a food ordering system works.

The project has three types of users: Customer, Admin, and Rider. Each user has different features and responsibilities.

## What can you do with FoodFlow?

### Customer
- Create an account and log in.
- Browse restaurants and their food menus.
- Add food items to the cart.
- Update or remove items from the cart.
- Place orders and check order history.
- View order details and cancel eligible pending orders.

### Admin
- Manage restaurants and food items.
- View all customer orders.
- Update order status.
- View and manage riders.
- Approve riders.

### Rider
- Log in and view assigned orders.
- Update order status.
- Share current location through the browser.

### Location Tracking
- Uses the browser's Geolocation API to get the rider's location.
- Displays rider locations on a map using Leaflet and OpenStreetMap.
- Location updates work while the rider's browser page is active.

## Technologies Used

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** SQLite
- **ORM:** Prisma
- **Authentication:** JWT, bcryptjs
- **Maps:** Leaflet, OpenStreetMap
- **Other:** REST APIs, Browser Geolocation API

## How to Run the Project Locally

**1. Clone the repository**

```bash
git clone https://github.com/AyushTripathi327/Food-Flow.git
```

**2. Open the project folder**

```bash
cd Food-Flow
```

**3. Install dependencies**

```bash
npm install
```

**4. Create a `.env` file**

Add the environment variables required by the project. For example:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your_secret_key"
PORT=5000
```

**5. Generate Prisma Client**

```bash
npx prisma generate
```

**6. Run database migrations**

```bash
npx prisma migrate dev
```

**7. Start the server**

```bash
npm start
```

Open `http://localhost:5000` in your browser, if port 5000 is configured.

## What I Learned

While building FoodFlow, I got practical experience with:

- Creating backend APIs using Node.js and Express.
- Connecting a database using Prisma ORM.
- Implementing login and authentication using JWT.
- Managing different user roles with middleware.
- Working with cart and order management.
- Integrating browser-based location tracking.
- Testing features and fixing bugs during development.

## Future Improvements

There are still some things I would like to improve in this project:

- Add a real payment gateway.
- Improve live rider tracking.
- Add order notifications.
- Make the UI more responsive.
- Deploy the application online.

## Note

This project is built for learning purposes. The payment feature is currently simulated and does not involve real transactions. Rider location tracking works while the browser page is active.

---

**Developed by Ayush Tripathi**

[GitHub](https://github.com/AyushTripathi327) · [LinkedIn](https://www.linkedin.com/in/ayush-tripathi-6060b7231)
