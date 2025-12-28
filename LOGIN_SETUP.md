# Login System Setup Guide

## Backend Setup

### 1. Install Required Packages
```bash
cd backend
npm install bcryptjs jsonwebtoken
```

### 2. Configure Environment Variables
Create a `.env` file in the backend folder (copy from `.env.example`):
```
MONGO_URI=mongodb://localhost:27017/employee-management
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### 3. Update Employee Routes (Optional)
To protect employee routes with authentication, add the auth middleware:

In `routes/employeeRouters.js`:
```javascript
const auth = require("../middleware/auth");

// Add auth middleware to routes that should be protected
router.get("/", auth, async (req, res) => {
  // Your code
});
```

## Frontend Setup

### 1. Update index.js
Import the AppWrapper instead of App:
```javascript
import AppWrapper from './AppWrapper';
import ReactDOM from 'react-dom/client';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AppWrapper />
  </React.StrictMode>
);
```

### 2. Rename App.js to AppDashboard.js
The current App.js contains the dashboard logic. Rename it to `AppDashboard.js` to avoid conflicts with the new AppWrapper.js which handles authentication.

## API Endpoints

### Authentication Routes

#### Register
```
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

Response:
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGc...",
  "user": {
    "id": "65a7b...",
    "username": "john_doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": {
    "id": "65a7b...",
    "username": "john_doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

#### Get Current User
```
GET /api/auth/me
Authorization: Bearer <token>
```

## Using the Token in Requests

All authenticated requests should include the token in the Authorization header:

```javascript
// Example with axios
const token = localStorage.getItem('token');
axios.get('/api/employees', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

## Key Features

✅ User Registration with validation
✅ Secure Login with password hashing (bcryptjs)
✅ JWT Token Authentication
✅ Role-based access (admin, manager, user)
✅ Auto-login on page refresh
✅ Logout functionality
✅ Protected API endpoints

## Security Notes

1. Change the JWT_SECRET in production to a strong, unique value
2. Use HTTPS in production
3. Store tokens securely (localStorage is used here, but httpOnly cookies are more secure)
4. Implement password reset functionality
5. Add rate limiting to prevent brute force attacks
