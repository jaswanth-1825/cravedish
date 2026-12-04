# 🍔 CraveDish – Full Stack Food Ordering Website

CraveDish is a modern, responsive food ordering web application that allows users to explore food items, manage their shopping cart, and place food orders through an attractive and user-friendly interface.

Built using React.js, Node.js, Express.js, and Supabase, the project combines modern frontend development with backend API integration and database management.

## 1. Project Overview

CraveDish provides a simple and convenient online food ordering experience. Users can create accounts, sign in, browse food items, add products to their cart, and place orders.

The application uses Supabase for authentication and database management, with Node.js and Express.js handling backend operations.

## 2. Technologies Used

- **Frontend:** React.js, Vite, HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **API:** REST API
- **Version Control:** Git and GitHub

## 3. Features

- User Registration and Login
- Secure User Authentication
- Responsive Food Ordering Interface
- Browse Food Items and Categories
- Shopping Cart Management
- Place Food Orders
- Supabase Database Integration
- REST API Integration
- User-specific Order Management
- Mobile-Friendly Design

## 4. Project Setup

### Prerequisites

- Node.js 18+
- npm
- Git
- VS Code
- Supabase Account

### Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CraveDish
```

### Install Dependencies

```bash
npm run setup
```

## 5. Environment Variables

Create the following environment files.

**Server – `server/.env`**

```env
PORT=5000
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

**Client – `client/.env`**

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

**Note:** Never expose your Supabase Service Role Key in frontend code or upload it to GitHub.

## 6. Run the Application

```bash
npm run dev
```

Open the application in your browser:

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 7. Database Configuration

CraveDish uses Supabase PostgreSQL for storing application data.

To view saved records:

1. Open Supabase Dashboard.
2. Select your CraveDish project.
3. Navigate to Table Editor.
4. Select the required table to view stored data.

## 8. API Integration

The backend uses Express.js to handle API requests.

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/health` | Check server status |
| GET | `/api/orders` | Retrieve orders |
| POST | `/api/orders` | Create a new order |
| PATCH | `/api/orders/:id` | Update an order |
| DELETE | `/api/orders/:id` | Delete an order |

*Refer to the actual backend implementation for the available endpoints.*

## 9. Future Enhancements

- Online Payment Integration
- Live Order Tracking
- Food Ratings and Reviews
- Order History
- Restaurant Management Dashboard
- Improved Search and Filtering

## 10. Project Repository

**Project Name:** CraveDish  
**Category:** Full Stack Web Development  
**Frontend:** React.js + Vite  
**Backend:** Node.js + Express.js  
**Database:** Supabase PostgreSQL

**GitHub:** Add your repository link here.

## 11. Author

**Jaswanth**

GitHub: https://github.com/jaswanth-1825

---

⭐ If you like this project, consider giving it a star on GitHub!

**CraveDish – Good Food. Great Experience. Happy Moments! 🍕**
