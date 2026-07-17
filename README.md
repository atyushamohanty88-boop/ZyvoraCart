# ZyvoraCart — Full-Stack E-Commerce Platform

ZyvoraCart is a production-grade, portfolio-quality e-commerce platform built with a modern React.js frontend, a robust Python/FastAPI backend, and a MySQL database.

---

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, React Router DOM, Axios, Context API, Framer Motion, React Icons, Swiper.js, React Toastify
- **Backend:** Python 3.10+, FastAPI, SQLAlchemy (ORM), Alembic (database migrations), PyMySQL, python-jose (JWT auth), passlib[bcrypt] (password hashing), Pydantic v2 (validation)
- **Database:** MySQL 8.x (running locally)
- **Testing:** pytest

---

## Repository Layout

```
ecommerce-app/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── core/          # config.py, security.py, dependencies.py
│   │   ├── db/            # base.py, session.py
│   │   ├── models/        # SQLAlchemy models
│   │   ├── schemas/       # Pydantic schemas
│   │   ├── crud/          # DB access layer
│   │   ├── api/v1/routes/ # HTTP routes
│   │   ├── services/      # Business logic (cart, stock, orders)
│   │   └── utils/
│   ├── alembic/           # Database migration files
│   ├── tests/             # Unit and integration tests
│   ├── requirements.txt
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/    # layout/, product/, cart/, common/, forms/
│   │   ├── context/       # AuthContext, CartContext, WishlistContext
│   │   ├── hooks/
│   │   ├── services/      # Axios client & API endpoints
│   │   ├── utils/
│   │   └── constants/
│   └── .env
└── docs/                  # Architecture, ERD, Postman collection
```

---

## Local Setup Instructions

### 1. Database Setup
Ensure that MySQL is running locally on your machine.
1. Log into your MySQL console or Workbench.
2. Create an empty database named `zyvoracart_db`:
   ```sql
   CREATE DATABASE zyvoracart_db;
   ```

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment:
   ```bash
   python -m venv .venv
   # Windows:
   .venv\Scripts\activate
   # Linux/macOS:
   source .venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Configure environment variables:
   Copy `.env.example` to a new file named `.env` and fill in your database credentials:
   ```env
   DATABASE_URL="mysql+pymysql://<username>:<password>@localhost:3306/zyvoracart_db"
   ```
5. Apply Alembic database migrations to upgrade the schema:
   ```bash
   alembic upgrade head
   ```
6. Start the FastAPI development server:
   ```bash
   uvicorn app.main:app --reload
   ```
   The backend API documentation will be available at `http://localhost:8000/docs` (Swagger UI).

### 3. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install npm packages:
   ```bash
   npm install
   ```
3. Configure environment variables:
   Ensure `.env` matches `.env.example` and points to the correct backend API URL:
   ```env
   VITE_API_URL="http://localhost:8000/api/v1"
   ```
4. Start the frontend Vite development server:
   ```bash
   npm run dev
   ```
   The application will be accessible at `http://localhost:5173`.
