# SpendWise

SpendWise is a personal expense and monthly budget tracker built with React, Vite, Express, MongoDB, and Mongoose. The app stores all expenses and budgets in MongoDB; it does not ship with demo transactions.

## Requirements

- Node.js 20 or newer and npm
- MongoDB running locally, or a MongoDB Atlas connection string

## Run locally

1. Copy `.env.example` to `server/.env` and set `MONGODB_URI` to your local or Atlas database. Keep the real `.env` private.
2. Install dependencies from the repository root: `npm install`, then `npm install --prefix server`, then `npm install --prefix client`.
3. Start both applications with `npm run dev`.
4. Open `http://localhost:5173`. The API runs at `http://localhost:5000/api`.

To create a production client build, run `npm run build`. Start the API with `npm start`. Set `CLIENT_URL` to the deployed client origin. The server serves `client/dist` when it exists.

## API

- `GET /api/health`
- `GET /api/expenses?month=YYYY-MM&category=...&search=...`
- `POST /api/expenses`
- `PUT /api/expenses/:id`
- `DELETE /api/expenses/:id`
- `GET /api/budgets?month=YYYY-MM`
- `PUT /api/budgets/:month` with `{ "amount": 2000 }`

Expenses include a description, amount, category, date, and optional note. Supported categories are Food & Dining, Transport, Shopping, Bills & Utilities, Entertainment, Health, Travel, and Other.

## GitHub submission

Commit source code, `README.md`, `.gitignore`, and `.env.example`. Do not commit `server/.env`, database credentials, `node_modules`, or build output. For Atlas, create a database user with a strong password and allow only the required network access. Confirm the repository is private/public as expected before pushing.
