# Phone Pe Mern Backend

Node.js and Express backend for a phone-pay-style wallet API. The app uses MongoDB for persistence, JWT for authentication, and Swagger UI for API documentation.

## Features

- User registration and login
- JWT-protected profile and wallet routes
- Money transfer between users
- Add money and pay bill wallet actions
- Swagger UI documentation

## Tech Stack

- Node.js
- Express
- MongoDB + Mongoose
- JWT
- bcryptjs
- swagger-ui-express

## Prerequisites

- Node.js 18+ recommended
- MongoDB instance or Atlas connection string

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file in the project root with:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

## Running the App

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

The server starts on `http://localhost:3000` by default.

## Available Scripts

- `npm run dev` - start the server with Nodemon
- `npm start` - start the server with Node
- `npm run swagger` - generate Swagger output
- `npm run seed` - run the seed script if present

## API Routes

Base URL: `/api`

### Auth

- `POST /api/auth/register` - register a user
- `POST /api/auth/login` - log in a user
- `POST /api/auth/setup-mpin` - set up MPIN for the authenticated user
- `GET /api/auth/profile` - get the authenticated user profile

### Transactions

- `POST /api/transactions/send` - send money to another user
- `GET /api/transactions/history` - get transaction history

### Wallet

- `POST /api/wallet/add-money` - add money to the authenticated wallet
- `POST /api/wallet/pay-bill` - pay a bill from the authenticated wallet

## Swagger UI

Once the server is running, Swagger UI is available at:

```text
/api-docs
```

## Project Structure

```text
src/
  config/
  controller/
  middleware/
  models/
  routes/
server.js
swagger-output.json
```

## Notes

- The app expects MongoDB connection details in `MONGO_URI`.
- Protected routes require a Bearer token in the `Authorization` header.
- If Swagger output is missing, run the Swagger generation script first.
