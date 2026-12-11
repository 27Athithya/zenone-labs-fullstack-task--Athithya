# TaskFlow Backend - NestJS API

A production-ready NestJS backend API for TaskFlow task management application.

## Prerequisites

- Node.js 18+
- PostgreSQL 12+
- npm or yarn

## Installation

```bash
# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Create database and run migrations
npx prisma migrate dev --name init

# (Optional) Seed the database
npx prisma db seed
```

## Configuration

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

Update the following variables:
- `DATABASE_URL` - PostgreSQL connection string
- `PORT` - Server port (default: 3001)
- `JWT_SECRET` - Secret key for JWT tokens
- `NODE_ENV` - Environment (development/production)

## Running the Application

### Development

```bash
npm run start:dev
```

Starts the server in watch mode with hot reload.

### Production

```bash
npm run build
npm run start:prod
```

## Available Scripts

- `npm run start` - Start the application
- `npm run start:dev` - Start in development mode with watch
- `npm run start:debug` - Start with debugging enabled
- `npm run start:prod` - Start production build
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:e2e` - Run end-to-end tests

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users

- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update user profile

### Tasks

- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/stats` - Get task statistics
- `GET /api/tasks/:id` - Get specific task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Analytics

- `GET /api/analytics/metrics` - Get productivity metrics
- `GET /api/analytics/activity` - Get recent activity

### Admin

- `GET /api/admin/stats` - Get system statistics
- `GET /api/admin/users` - Get all users

## Database Schema

### User

- id (UUID)
- email (String, unique)
- password (String, hashed)
- firstName (String, optional)
- lastName (String, optional)
- role (Enum: USER, ADMIN)
- createdAt (DateTime)
- updatedAt (DateTime)

### Task

- id (UUID)
- title (String)
- description (String, optional)
- status (Enum: TODO, IN_PROGRESS, REVIEW, DONE)
- priority (Enum: LOW, MEDIUM, HIGH)
- dueDate (DateTime, optional)
- userId (UUID, FK to User)
- createdAt (DateTime)
- updatedAt (DateTime)

## Project Structure

```
src/
├── auth/              # Authentication module
├── users/             # Users module
├── tasks/             # Tasks module
├── analytics/         # Analytics module
├── admin/             # Admin module
├── common/            # Shared utilities
│   ├── decorators/   # Custom decorators
│   ├── guards/       # Route guards
│   ├── filters/      # Exception filters
│   └── interceptors/ # HTTP interceptors
├── config/            # Configuration files
├── prisma/            # Database module
└── main.ts            # Application entry point
```

## Security

- JWT-based authentication
- Password hashing with bcrypt
- CORS enabled
- Input validation with class-validator
- Role-based access control

## Error Handling

The application includes:
- Global exception filter
- Logging interceptor
- Input validation pipe
- Error responses with status codes

## Next Steps

1. Set up PostgreSQL database
2. Configure environment variables
3. Run migrations
4. Start the development server
5. Connect frontend to API endpoints

## Support

For issues or questions, please refer to the main project documentation.
