# FitPlanHub - Trainers & Users Platform

A full-stack web application where certified trainers create fitness plans and users can purchase and follow these plans. Built with Node.js, Express, MongoDB, and React.

## Features

### User & Trainer Authentication
- Signup and login for both trainers and regular users
- Password hashing with bcrypt
- JWT token-based authentication

### Trainer Dashboard
- Create fitness plans with title, description, price, and duration
- Edit and delete their own plans
- View all plans created by the trainer

### User Subscriptions
- Browse all available fitness plans
- Purchase/subscribe to plans (simulated payment)
- Access full plan details after subscription
- View subscription status and expiry

### Access Control
- Non-subscribers see preview (title, trainer name, price)
- Subscribers get full access to plan details
- Role-based access control (User vs Trainer)

### Follow Trainers
- Follow/unfollow trainers
- View list of followed trainers
- Personalized feed with plans from followed trainers

### Personalized Feed
- Shows all plans from trainers the user follows
- Indicates which plans the user has purchased
- Includes trainer information in each feed item

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **React Router** - Routing
- **Axios** - HTTP client
- **CSS3** - Styling

## Project Structure

```
FitPlanHub/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Plan.js
│   │   ├── Subscription.js
│   │   └── Follow.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── plans.js
│   │   ├── subscriptions.js
│   │   ├── trainers.js
│   │   └── feed.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── Navbar.css
│   │   ├── pages/
│   │   │   ├── LandingPage.js
│   │   │   ├── Login.js
│   │   │   ├── Signup.js
│   │   │   ├── TrainerDashboard.js
│   │   │   ├── PlanDetails.js
│   │   │   ├── UserFeed.js
│   │   │   └── TrainerProfile.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── .env.example
├── postman/
│   └── FitPlanHub_API.postman_collection.json
└── README.md
```

## Database Schema

### User Model
- `name` (String, required)
- `email` (String, required, unique)
- `password` (String, required, hashed)
- `role` (String, enum: 'user' | 'trainer')
- `isCertified` (Boolean, default: false)
- `createdAt` (Date)

### Plan Model
- `title` (String, required)
- `description` (String, required)
- `price` (Number, required)
- `duration` (Number, required, in days)
- `trainer` (ObjectId, ref: User)
- `createdAt` (Date)
- `updatedAt` (Date)

### Subscription Model
- `user` (ObjectId, ref: User)
- `plan` (ObjectId, ref: Plan)
- `purchaseDate` (Date)
- `expiryDate` (Date)
- `status` (String, enum: 'active' | 'expired')

### Follow Model
- `follower` (ObjectId, ref: User)
- `trainer` (ObjectId, ref: User)
- `followedAt` (Date)

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user/trainer
- `POST /api/auth/login` - Login user/trainer
- `GET /api/auth/me` - Get current user (Protected)

### Plans
- `GET /api/plans` - Get all plans (Public)
- `GET /api/plans/:id` - Get single plan (Public)
- `POST /api/plans` - Create plan (Protected, Trainer only)
- `PUT /api/plans/:id` - Update plan (Protected, Trainer owner only)
- `DELETE /api/plans/:id` - Delete plan (Protected, Trainer owner only)
- `GET /api/plans/trainer/my-plans` - Get trainer's plans (Protected, Trainer only)

### Subscriptions
- `POST /api/subscriptions` - Subscribe to plan (Protected, User only)
- `GET /api/subscriptions/my-subscriptions` - Get user's subscriptions (Protected, User only)
- `GET /api/subscriptions/check/:planId` - Check subscription status (Protected)

### Trainers
- `GET /api/trainers` - Get all trainers (Public)
- `GET /api/trainers/:id` - Get trainer profile (Public)
- `POST /api/trainers/:id/follow` - Follow trainer (Protected, User only)
- `DELETE /api/trainers/:id/follow` - Unfollow trainer (Protected, User only)
- `GET /api/trainers/following/list` - Get followed trainers (Protected, User only)

### Feed
- `GET /api/feed` - Get personalized feed (Protected, User only)

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fitplanhub
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
```

4. Start MongoDB (if running locally):
```bash
# On Windows
net start MongoDB

# On macOS/Linux
sudo systemctl start mongod
```

5. Run the backend server:
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Usage

### Creating a Trainer Account
1. Go to Signup page
2. Select "Trainer" as role
3. Optionally check "I am a certified trainer"
4. Fill in name, email, and password
5. After signup, you'll be redirected to the Trainer Dashboard

### Creating a User Account
1. Go to Signup page
2. Select "User" as role
3. Fill in name, email, and password
4. After signup, you'll be redirected to the User Feed

### As a Trainer
1. Login with trainer credentials
2. Go to Dashboard
3. Click "Create New Plan"
4. Fill in plan details (title, description, price, duration)
5. Save the plan
6. Edit or delete plans as needed

### As a User
1. Login with user credentials
2. Browse plans on the landing page
3. Click on a plan to view details
4. Subscribe to a plan (simulated payment)
5. View full plan details after subscription
6. Follow trainers to see their plans in your feed
7. Visit trainer profiles to follow/unfollow

## Testing with Postman

A Postman collection is included in the `postman/` directory. Import `FitPlanHub_API.postman_collection.json` into Postman to test all API endpoints.

### Setting up Postman Environment
1. Create a new environment in Postman
2. Add variables:
   - `base_url`: `http://localhost:5000/api`
   - `token`: (will be set automatically after login)

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRE` - JWT token expiration time

### Frontend (.env)
- `REACT_APP_API_URL` - Backend API URL

## Security Features
- Password hashing with bcrypt
- JWT token authentication
- Protected routes with middleware
- Role-based access control
- Input validation

## Future Enhancements
- Real payment gateway integration
- Email notifications
- Plan reviews and ratings
- Progress tracking for users
- Workout videos and images
- Social features (comments, likes)
- Admin dashboard
- Analytics for trainers

## License

This project is created for educational purposes.

## Author

Created as part of a Mini Project assignment.

## Support

For issues or questions, please check the code comments or create an issue in the repository.

