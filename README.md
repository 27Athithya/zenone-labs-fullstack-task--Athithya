# TaskFlow

## PostgreSQL (local development)

1. Copy `.env.example` to `.env` and update the database credentials if needed.
2. Start PostgreSQL with `docker compose up -d postgres`.
3. The database is available at `localhost:5432`; Prisma reads `DATABASE_URL` from the environment.
4. To stop PostgreSQL, run `docker compose down`. Data is retained in the `postgres_data` volume.

The checked-in environment files contain development-only example values. Do not use them in production or commit your local `.env`.