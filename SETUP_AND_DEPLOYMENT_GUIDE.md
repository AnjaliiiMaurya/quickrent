# Full-Stack Rental Car Management System - Complete Setup & Deployment Guide

## Table of Contents
1. [Project Overview](#project-overview)
2. [Prerequisites](#prerequisites)
3. [Local Development Setup](#local-development-setup)
4. [Environment Configuration](#environment-configuration)
5. [Database Setup](#database-setup)
6. [API Integration](#api-integration)
7. [Running Locally](#running-locally)
8. [Deployment to Render](#deployment-to-render)
9. [Testing](#testing)
10. [UI/UX Improvements](#uiux-improvements)

## Project Overview

This is a complete full-stack rental car management system featuring:
- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js + Express.js
- **Database**: MongoDB
- **Payment**: Razorpay Integration
- **AI**: Google Gemini API Chatbot
- **Multi-Language**: English & Hindi Support
- **Deployment**: Render (Cloud)

## Prerequisites

### Required Installations
1. **Node.js** (v14 or higher) - [Download](https://nodejs.org)
2. **MongoDB Atlas Account** - [Sign Up](https://www.mongodb.com/cloud/atlas)
3. **Razorpay Account** - [Sign Up](https://razorpay.com)
4. **Google Cloud API Key** (for Gemini AI) - [Setup](https://makersuite.google.com/app/apikey)
5. **Git** - [Download](https://git-scm.com)
6. **Render Account** - [Sign Up](https://render.com)

## Local Development Setup

### Step 1: Clone/Setup Project
```bash
# Navigate to project directory
cd "c:/Users/User/Desktop/PROJECTS_UG/Anjali Maurya FINAL PROJECT RENTAL CAR"

# Install dependencies
npm install
```

### Step 2: Install Global Dependencies
```bash
npm install -g nodemon  # For auto-reload during development
```

## Environment Configuration

### Step 1: Create .env File
The .env file should already exist. Update it with your credentials:

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/rental_car_db?retryWrites=true&w=majority

# Razorpay Keys
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# Google Gemini API Key
GEMINI_API_KEY=your_gemini_api_key

# Admin Credentials
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123

# Server Configuration
PORT=3000
NODE_ENV=development

# Session Secret
SESSION_SECRET=your_secret_key_here
```

### Step 2: Get Credentials

#### MongoDB Atlas Setup:
1. Go to MongoDB Atlas
2. Create a cluster (Free Tier available)
3. Create a database user with password
4. Get connection string
5. Replace `<username>`, `<password>`, and cluster details in URI

#### Razorpay Setup:
1. Create business account on Razorpay
2. Go to Settings → API Keys
3. Copy Key ID and Key Secret
4. Paste in .env file

#### Google Gemini API Key:
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the key and paste in .env file

## Database Setup

### MongoDB Collections Structure

**Users Collection:**
```json
{
  "_id": ObjectId,
  "email": "user@example.com",
  "username": "username",
  "password": "hashed_password",
  "phone": "9876543210",
  "aadharNumber": "1234 5678 9012",
  "drivingLicense": "DL123456",
  "aadharUpload": "filename",
  "drivingLicenseUpload": "filename",
  "createdAt": Date,
  "updatedAt": Date
}
```

**Bookings Collection:**
```json
{
  "_id": ObjectId,
  "bookingId": "uuid",
  "userId": ObjectId,
  "email": "user@example.com",
  "fullName": "John Doe",
  "phone": "9876543210",
  "pickup": "Location A",
  "pickupDate": Date,
  "dropoff": "Location B",
  "dropoffDate": Date,
  "carType": "SUV",
  "carModel": "Mahindra XUV700",
  "totalPrice": 5000,
  "status": "Confirmed",
  "paymentStatus": "Completed",
  "razorpayOrderId": "order_id",
  "razorpayPaymentId": "payment_id",
  "createdAt": Date,
  "updatedAt": Date
}
```

**Payments Collection:**
```json
{
  "_id": ObjectId,
  "userId": ObjectId,
  "bookingId": ObjectId,
  "email": "user@example.com",
  "razorpayOrderId": "order_id",
  "razorpayPaymentId": "payment_id",
  "razorpaySignature": "signature",
  "amount": 5000,
  "currency": "INR",
  "status": "Completed",
  "paymentMethod": "Razorpay",
  "createdAt": Date,
  "updatedAt": Date
}
```

## API Integration

### Available API Endpoints

#### User Routes
- **POST** `/register` - Register new user
- **POST** `/login` - Login user
- **GET** `/dashboard/:userId` - Get user dashboard

#### Booking Routes
- **POST** `/bookings` - Create new booking
- **GET** `/bookings/:userId` - Get user bookings

#### Payment Routes
- **POST** `/create-order` - Create Razorpay order
- **POST** `/verify-payment` - Verify payment

#### Document Upload
- **POST** `/upload-documents/:userId` - Upload Aadhar & Driving License

#### Admin Routes
- **POST** `/admin/login` - Admin login
- **GET** `/admin/users` - Get all users
- **GET** `/admin/bookings` - Get all bookings
- **GET** `/admin/payments` - Get all payments
- **PUT** `/admin/bookings/:bookingId` - Update booking status

#### Chatbot
- **POST** `/api/chatbot` - AI chatbot endpoint

## Running Locally

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

Access the application:
- **Main Site**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin
- **Chatbot**: Available on all pages (bottom-right)

## Deployment to Render

### Step 1: Prepare Project
```bash
# Create .gitignore if not present
echo "node_modules/\n.env\nuploads/" > .gitignore

# Initialize git
git init
git add .
git commit -m "Initial commit"
```

### Step 2: Create GitHub Repository
1. Go to [GitHub](https://github.com/new)
2. Create new repository
3. Upload your project:
```bash
git remote add origin https://github.com/yourusername/rental-car-system.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy to Render
1. Go to [Render.com](https://render.com)
2. Click "New+" → "Web Service"
3. Connect GitHub repository
4. Configure:
   - **Name**: rental-car-system
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Runtime**: Node 18

### Step 4: Add Environment Variables in Render
1. Go to Environment section
2. Add all variables from .env:
   - MONGODB_URI
   - RAZORPAY_KEY_ID
   - RAZORPAY_KEY_SECRET
   - GEMINI_API_KEY
   - ADMIN_USERNAME
   - ADMIN_PASSWORD
   - PORT
   - NODE_ENV
   - SESSION_SECRET

### Step 5: Deploy
Click "Create Web Service" - Render will automatically build and deploy

## Testing

### Manual Testing Checklist

#### User Registration & Login
- [ ] Register with valid email
- [ ] Login with correct credentials
- [ ] Login fails with wrong credentials
- [ ] Username/email uniqueness validation

#### Booking System
- [ ] Create booking with all required fields
- [ ] Booking validation works
- [ ] Total price calculates correctly

#### Payment Integration
- [ ] Click "Confirm Booking" redirects to payment
- [ ] Razorpay modal opens successfully
- [ ] Test payment with Razorpay test keys
- [ ] Payment verification works
- [ ] Booking status updates to "Confirmed" after payment

#### Multi-Language Support
- [ ] Language toggle works
- [ ] All text changes to selected language
- [ ] Language preference persists on refresh

#### AI Chatbot
- [ ] Chatbot opens/closes
- [ ] Can send messages
- [ ] Bot responds appropriately
- [ ] Chat history maintained

#### Admin Panel
- [ ] Admin login works
- [ ] Can view all users
- [ ] Can view all bookings
- [ ] Can view all payments
- [ ] Can update booking status

## UI/UX Improvements

### Recommended Enhancements

#### 1. **Responsive Design**
```css
/* Add mobile-first breakpoints */
@media (max-width: 768px) {
    .header-content { flex-direction: column; }
    .booking-form { grid-template-columns: 1fr; }
    #chatbot-container { width: 100vw; height: 100vh; }
}
```

#### 2. **Loading States**
- Add loading spinners during API calls
- Show toast notifications for success/error
- Disable buttons during form submission

#### 3. **Form Validation**
- Real-time validation feedback
- Clear error messages
- Password strength indicator

#### 4. **Better Accessibility**
- Add ARIA labels
- Improve color contrast
- Keyboard navigation support

#### 5. **Performance**
- Image optimization/lazy loading
- Minify CSS/JavaScript
- Implement caching strategies

#### 6. **Visual Enhancements**
- Add animations/transitions
- Improve card designs
- Better color scheme consistency

### Sample Improvement Code:

#### Toast Notification System
```javascript
class ToastNotification {
    static show(message, type = 'info', duration = 3000) {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4caf50' : '#f44336'};
            color: white;
            padding: 16px 24px;
            border-radius: 8px;
            animation: slideInUp 0.3s ease;
        `;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), duration);
    }
}

// Usage
ToastNotification.show('Booking confirmed!', 'success');
```

#### Loading Spinner Component
```javascript
class Loader {
    static show() {
        const loader = document.createElement('div');
        loader.id = 'loader';
        loader.innerHTML = `
            <div class="spinner"></div>
            <p>Loading...</p>
        `;
        document.body.appendChild(loader);
    }

    static hide() {
        document.getElementById('loader')?.remove();
    }
}
```

## Security Recommendations

1. **API Authentication**
   - Implement JWT tokens
   - Add request validation
   - Implement rate limiting

2. **Data Protection**
   - Use HTTPS only
   - Implement CORS properly
   - Validate all inputs

3. **Password Security**
   - Enforce strong passwords
   - Implement password reset
   - Add two-factor authentication

4. **Database Security**
   - Use connection strings with proper credentials
   - Implement database backups
   - Use MongoDB IP whitelist

## Troubleshooting

### Common Issues & Solutions

#### MongoDB Connection Error
```
Error: connect ECONNREFUSED
Solution: Check MongoDB URI in .env, ensure connection string is correct
```

#### Razorpay Error
```
Error: Invalid key
Solution: Verify RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env
```

#### Chatbot Not Responding
```
Error: API error
Solution: Check GEMINI_API_KEY, ensure API is enabled in Google Cloud
```

#### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000
```

## Support & Resources

- [Node.js Documentation](https://nodejs.org/docs)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Express.js Guide](https://expressjs.com)
- [Razorpay Documentation](https://razorpay.com/docs)
- [Google Gemini API](https://ai.google.dev)
- [Render Deployment Guide](https://render.com/docs)

## License

This project is open source and available for educational purposes.

---

**Version**: 2.0.0  
**Last Updated**: April 2026
