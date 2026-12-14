# PrintFlow – Custom Printing Order Application

PrintFlow is a full-stack web application designed to make custom printing orders simple and convenient. Users can explore printing products, customize their requirements, upload artwork, get price estimates, place orders, and track their orders online.

## Live Demo

- **Frontend:** https://print-flow-nu.vercel.app/
- **Backend:** https://modest-youth-production-04941543.up.railway.app/

## Features

- Browse printing products and categories.
- View individual product details.
- Select printing specifications such as size and material.
- Choose quantity and view estimated pricing.
- Upload custom artwork.
- Add products to the shopping cart.
- Place custom printing orders.
- Track order status using an order number.
- Submit enquiries through the contact form.

## Technologies Used

### Frontend
- React
- JavaScript
- Tailwind CSS
- React Router
- Lucide React

### Backend
- Node.js
- Express.js
- MySQL
- Multer

### Deployment
- Vercel – Frontend
- Railway – Backend and Database

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/naveen1604r/PrintFlow.git
cd PrintFlow
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

Create a `.env` file inside the client folder:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the server folder and configure your database credentials:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=your_database
DB_PORT=3306
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

## Project Structure

```text
PrintFlow/
├── client/
│   ├── public/
│   └── src/
├── server/
│   ├── config/
│   ├── routes/
│   ├── uploads/
│   └── server.js
└── README.md
```

## Developer

Naveen T.H.

GitHub: https://github.com/naveen1604r/PrintFlow
