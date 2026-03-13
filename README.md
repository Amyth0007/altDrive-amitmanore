# Angular + MEAN/MERN Stack Interview Project

This is a comprehensive full-stack application 
It fulfills the requirements of setting up a CRUD interface, MySQL user auth integration, RESTful orders API, and displaying third-party Weather data.

## Project Structure
- **Backend**: Node.js, Express, Mongoose (MongoDB), Sequelize , Jest.
- **Frontend**: Angular 

## Features
1. **Section 1: MEAN App**: CRUD operations on `Product` (MongoDB).
2. **Section 2: MySQL/Auth**: User registration and login using Sequelize, bcrypt hashing, and JWT tokens.
3. **Section 3: API Dev**: `Order` entity linking Users to Products, fully RESTful CRUD flow.
4. **Section 4: API Integration**: Backend fetches data from Open-Meteo, displayed dynamically on Angular Dashboard.

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB running locally at `mongodb://127.0.0.1:27017`

### 1. Run the Backend

\`\`\`bash
cd backend
npm install
npm run dev
\`\`\`
The backend server runs on `http://localhost:3000`.

### 2. Run the Frontend
\`\`\`bash
cd frontend
npm install
npm start
\`\`\`
The application will open on `http://localhost:4200`.

### 3. Running Unit Tests
\`\`\`bash
cd backend
npm test
\`\`\`

## Using The Application
1. **Register**: Start by navigating to `/register` and creating an account.
2. **Login**: Login with your new account credentials.
3. **Dashboard**: Observe the integrated Weather data API proxy.
4. **Products**: Add new products, see changes reflected instantly.
5. **Orders**: Build an order payload mapping your User Session to the products.

> **Design Consideration:** We utilized modern Glassmorphism with dark-mode aesthetic.
