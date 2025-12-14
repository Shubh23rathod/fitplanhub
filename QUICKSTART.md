# Quick Start Guide - FitPlanHub

This guide will help you get FitPlanHub up and running quickly.

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js (v14 or higher) installed
- ✅ MongoDB installed and running (or MongoDB Atlas account)
- ✅ npm or yarn package manager

## Step-by-Step Setup

### 1. Backend Setup (5 minutes)

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
# Windows (PowerShell):
Copy-Item .env.example .env

# macOS/Linux:
cp .env.example .env

# Edit .env file and update:
# - MONGODB_URI (if using local MongoDB, keep default)
# - JWT_SECRET (change to a random string)

# Start MongoDB (if using local installation)
# Windows:
net start MongoDB

# macOS:
brew services start mongodb-community

# Linux:
sudo systemctl start mongod

# Start the backend server
npm run dev
```

Backend should now be running on `http://localhost:5000`

### 2. Frontend Setup (3 minutes)

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env file
# Windows (PowerShell):
Copy-Item .env.example .env

# macOS/Linux:
cp .env.example .env

# .env file should already have correct API URL
# Start the frontend development server
npm start
```

Frontend should now be running on `http://localhost:3000`

### 3. Test the Application

1. Open your browser and go to `http://localhost:3000`
2. You should see the FitPlanHub landing page
3. Click "Signup" to create an account
4. Try creating both a User and Trainer account

## Testing with Postman

1. Open Postman
2. Import the collection: `postman/FitPlanHub_API.postman_collection.json`
3. Create a new environment with variable:
   - `base_url`: `http://localhost:5000/api`
4. Start testing endpoints:
   - First, signup/login to get a token
   - Token will be automatically saved to environment
   - Use other endpoints to test functionality

## Common Issues & Solutions

### MongoDB Connection Error
**Problem**: `MongoDB connection error`
**Solution**: 
- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- For MongoDB Atlas, ensure IP is whitelisted

### Port Already in Use
**Problem**: `Port 5000 already in use`
**Solution**: 
- Change PORT in backend/.env
- Or stop the process using port 5000

### CORS Error
**Problem**: CORS errors in browser console
**Solution**: 
- Ensure backend is running
- Check REACT_APP_API_URL in frontend/.env
- Restart both servers

### Module Not Found
**Problem**: `Cannot find module`
**Solution**: 
- Delete node_modules folder
- Run `npm install` again

## Next Steps

1. Create a trainer account
2. Create some fitness plans
3. Create a user account
4. Browse plans and subscribe
5. Follow trainers
6. Check your personalized feed

## Need Help?

- Check the main README.md for detailed documentation
- Review API endpoints in Postman collection
- Check browser console for frontend errors
- Check terminal for backend errors

Happy coding! 🚀

