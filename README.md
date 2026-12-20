# SpendWise – Personal Expense & Budget Tracker

A full-stack MERN application for tracking personal expenses, managing monthly budgets, analyzing spending patterns, and monitoring financial activity through an interactive dashboard.

## Project Overview

SpendWise is a personal finance management web application developed using the MERN stack. It helps users record daily expenses, organize transactions by category, monitor monthly spending, and compare expenses against a monthly budget.

The application provides an interactive dashboard with charts and summary information, making expense tracking and budget monitoring easier.

## Features

- **Expense Management:** Add, view, edit, and delete expense records.
- **Monthly Tracking:** Navigate between months and view expenses for a selected period.
- **Category Filtering:** Filter transactions by expense category.
- **Search Functionality:** Search expenses using descriptions.
- **Budget Management:** Set and update monthly budgets.
- **Dashboard Analytics:** View spending summaries, daily spending patterns, and category-wise breakdowns.
- **Interactive Charts:** Visualize financial data using charts.
- **CSV Export:** Export visible expense records for further analysis.
- **Data Persistence:** Store expenses and budgets in MongoDB.
- **Input Validation:** Validate expense amounts, budget values, dates, and month inputs.
- **Error Handling:** Handle API errors through centralized backend middleware.
- **Automated Tests:** Test important validation, date-handling, and CSV-export behavior.

## Technologies Used

| Category | Technology |
|---|---|
| Frontend | React.js |
| Frontend Build Tool | Vite |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| API Communication | Axios |
| Data Visualization | Recharts |
| Icons | Lucide React |
| Testing | Node.js Test Runner |
| Version Control | Git and GitHub |
| AI-Assisted Development | Code0 and Codex |

## Application Architecture

SpendWise follows a client-server architecture.

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Dashboard and Expense Components]
    C --> D[Axios API Service]
    D --> E[Express REST API]
    E --> F[Expense and Budget Routes]
    F --> G[Controllers and Validation]
    G --> H[Mongoose Models]
    H --> I[(MongoDB Database)]
    I --> H
    H --> G
    G --> E
    E --> D
    D --> B
```

### Architecture Components

**Frontend**
- React components provide the user interface.
- Dashboard components display spending summaries and charts.
- Expense components handle transaction creation, editing, and display.
- Axios communicates with the backend REST API.

**Backend**
- Express.js handles API requests and responses.
- Routes define expense and budget endpoints.
- Controllers handle business operations and database interaction.
- Validation and centralized error handling help maintain reliable API behavior.

**Database**
- MongoDB stores expense and budget information.
- Mongoose schemas define the structure and validation rules for stored records.

## Project Structure

```text
SpendWise/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── utils/
│   │   └── App.jsx
│   ├── test/
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   ├── test/
│   └── package.json
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### Prerequisites

Install the following before running the application:

- Node.js 20 or later
- npm
- MongoDB Community Server or a MongoDB Atlas database
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/samruddhi0555/SpendWise-MERN-Expense-Tracker.git
```

Navigate to the project folder:

```bash
cd SpendWise-MERN-Expense-Tracker
```

Install root dependencies:

```bash
npm install
```

Install backend dependencies:

```bash
cd server
npm install
cd ..
```

Install frontend dependencies:

```bash
cd client
npm install
cd ..
```

### Environment Configuration

Copy `.env.example` to `server/.env`.

Configure the following environment variables:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/spendwise
CLIENT_URL=http://localhost:5173
```

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGODB_URI | MongoDB connection string |
| CLIENT_URL | Frontend origin used for CORS configuration |

For MongoDB Atlas, replace the local MongoDB URI with your Atlas connection string.

Do not commit `.env` files or database credentials to GitHub.

## Running the Application

Start the frontend and backend in development mode from the project root:

```bash
npm run dev
```

The application uses the following local development URLs:

| Component | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:5000 |

Make sure MongoDB is running and the backend environment variables are configured correctly.

## API Endpoints

### Expenses

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses` | Retrieve expenses |
| POST | `/api/expenses` | Create a new expense |
| PUT | `/api/expenses/:id` | Update an existing expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

The expense listing endpoint supports month, category, and description search filters.

### Budgets

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/budgets` | Retrieve budget information |
| PUT | `/api/budgets` | Create or update a monthly budget |

Budget records are associated with a month represented in `YYYY-MM` format.

### Health Check

The backend also provides a health-check endpoint for checking server availability.

## Automated Testing

SpendWise uses the Node.js built-in test runner.

Run the test suite from the project root:

```bash
npm test
```

The implemented tests cover:

- Date-only values retaining their calendar day across timezone offsets
- Valid month formats and invalid month rejection
- CSV formula-prefix neutralization and CSV quoting
- Strict budget month validation
- Expense amount validation for empty, null, invalid, and non-positive values

### Latest Test Results

| Metric | Result |
|---|---|
| Tests | 5 |
| Passed | 5 |
| Failed | 0 |

## Production Build

Build the frontend for production:

```bash
npm run build
```

The build generates optimized frontend assets in `client/dist`.

Start the backend in production mode:

```bash
npm start
```

The server can serve the production frontend when the build output is available.

**Build verification:** The production build completed successfully. Vite reported a large JavaScript chunk warning, which is a performance optimization consideration rather than a build failure.

## Screenshots and Demonstration

Screenshots of the running application can be added here to demonstrate the dashboard, expense management, budget tracking, and analytics.

Suggested screenshots:

- Dashboard overview
- Expense creation form
- Expense listing and filtering
- Budget management
- Category-wise analytics and charts

Place screenshots in a folder such as `docs/screenshots/` and update the image paths below.

Example:

```markdown
![SpendWise Dashboard](docs/screenshots/dashboard.png)

![Expense Management](docs/screenshots/expenses.png)

![Budget and Analytics](docs/screenshots/budget-analytics.png)
```

**GitHub Repository:**  
https://github.com/samruddhi0555/SpendWise-MERN-Expense-Tracker

## AI-Assisted Development Experience

AI tools were used during development to support code analysis, identify improvement areas, implement stability enhancements, and assist with project documentation.

### Code0 Development Activities

Four Code0 activities were completed as analysis and review tasks.

| No. | Activity | Objective | Outcome |
|---|---|---|---|
| 1 | Architecture Review | Analyze frontend, backend, routes, controllers, and database models | Identified architectural strengths and maintainability improvements |
| 2 | Automated Test Review | Examine testing gaps in date handling, budget validation, expense validation, and CSV export | Produced recommendations for additional test cases |
| 3 | Security Review | Review input validation, error handling, CSV export, API handling, and environment configuration | Identified security risks and recommended practical safeguards |
| 4 | README Documentation Review | Evaluate project documentation against assignment and portfolio requirements | Proposed a clearer README structure and documentation improvements |

These four Code0 activities were analysis and review tasks. They did not directly modify project source files.

### Codex-Assisted Stability Improvements

Codex was separately used to implement six stability improvements in the existing SpendWise codebase:

1. Timezone-safe date handling
2. CSV spreadsheet formula-injection prevention
3. Prevention of stale React requests overwriting newer results
4. Strict budget month validation
5. Strict expense amount validation
6. Safe backend error responses that avoid exposing internal error details

Codex also added automated tests for important validation and utility behavior.

**Verification results:**
- 14 existing or new files reported as modified/untracked during Git review
- 5 automated tests passed
- 0 test failures
- Production build completed successfully

AI-assisted development helped identify edge cases, improve validation, strengthen error handling, and document the project more effectively. All generated changes were verified through local testing and build execution.

## Current Limitations

- The application is currently designed as a single-user expense tracker.
- Authentication and per-user data ownership are not implemented.
- Expense listing does not currently provide full pagination.
- Currency and timezone behavior are based on existing application assumptions.

## Future Scope

Possible future enhancements include:

- User authentication and authorization
- User-specific expense and budget records
- Pagination for large transaction datasets
- Recurring expense tracking
- Advanced monthly and yearly analytics
- Configurable currency and timezone
- Budget alerts and spending notifications
- Cloud deployment and production monitoring

## Conclusion

SpendWise demonstrates the development of a full-stack MERN application with expense management, budget tracking, data visualization, database persistence, and REST API integration.

The project also includes AI-assisted development reviews, stability improvements, and automated testing, making it a practical example of applying full-stack development concepts to a personal finance use case.

---
