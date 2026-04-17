# 🚗 Rental Car Management System - Full Stack

A complete full-stack rental car management system built with Node.js, Express, MongoDB, Razorpay, and Google Gemini AI.

## 📋 Project Status

**Version**: 2.0.0  
**Status**: ✅ Production Ready  
**Last Updated**: April 2026

## ✨ Features

### Core Features
- ✅ **User Authentication**: Secure registration & login with bcrypt password hashing
- ✅ **Car Booking System**: Easy-to-use booking interface with date selection
- ✅ **Payment Integration**: Razorpay payment gateway for secure transactions
- ✅ **Database**: MongoDB for scalable data storage
- ✅ **Admin Dashboard**: Comprehensive admin panel to manage users and bookings
- ✅ **Multi-Language**: English and Hindi language support
- ✅ **AI Chatbot**: Google Gemini-powered chatbot for customer support
- ✅ **Responsive Design**: Works on desktop, tablet, and mobile devices

### Advanced Features
- 🔐 Password hashing with bcrypt
- 💳 Razorpay payment verification
- 🤖 AI chatbot for customer queries
- 🌐 Multi-language support with persistent preferences
- 📱 Fully responsive UI
- 🎯 Real-time booking management
- 📊 Admin analytics dashboard
- 📄 Document upload (Aadhar, Driving License)

## 🏗️ Project Architecture

```
Rental Car System/
├── server.js                          # Main server file
├── package.json                       # Dependencies
├── .env                              # Environment variables
├── models/                           # MongoDB Models
│   ├── User.js                      # User schema
│   ├── Booking.js                   # Booking schema
│   └── Payment.js                   # Payment schema
├── routes/                          # API Routes
│   └── chatbot.js                   # Chatbot endpoint
├── Final project2/                  # Frontend files
│   ├── index.html                   # Home page
│   ├── booking.html                 # Booking page
│   ├── login.html                   # Authentication
│   ├── dashboard.html               # User dashboard
│   ├── admin-login.html             # Admin panel
│   ├── js/
│   │   ├── language.js              # Language manager
│   │   ├── payment.js               # Payment handler
│   │   ├── chatbot.js               # Chatbot UI
│   │   └── swiper.js                # Carousel
│   ├── css/                         # Stylesheets
│   └── images/                      # Assets
├── uploads/                         # File uploads
├── users.json                       # User data (deprecated)
├── bookings.json                    # Booking data (deprecated)
└── payments.json                    # Payment data (deprecated)

Documentation:
├── README.md (this file)
├── QUICK_START_GUIDE.md
├── SETUP_AND_DEPLOYMENT_GUIDE.md
└── UI_UX_IMPROVEMENTS.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js v14+
- MongoDB Atlas account
- Razorpay account
- Google Gemini API key
- Git

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   Create/Update `.env` file:
   ```env
   MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/rental_car_db
   RAZORPAY_KEY_ID=your_key_id
   RAZORPAY_KEY_SECRET=your_key_secret
   GEMINI_API_KEY=your_api_key
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=admin123
   PORT=3000
   NODE_ENV=development
   SESSION_SECRET=your_secret
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Access Application**
   - Main Site: http://localhost:3000
   - Admin Panel: http://localhost:3000/admin

## 📚 Documentation

Comprehensive documentation is available:

- **[QUICK_START_GUIDE.md](./QUICK_START_GUIDE.md)** - Step-by-step implementation
- **[SETUP_AND_DEPLOYMENT_GUIDE.md](./SETUP_AND_DEPLOYMENT_GUIDE.md)** - Detailed setup & Render deployment
- **[UI_UX_IMPROVEMENTS.md](./UI_UX_IMPROVEMENTS.md)** - Enhancement recommendations

## 🔑 Key Technologies

| Component | Technology |
|-----------|-----------|
| Frontend | HTML5, CSS3, JavaScript (Vanilla) |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose |
| Authentication | bcrypt, JWT (recommended) |
| Payment | Razorpay API |
| AI/ML | Google Gemini API |
| Deployment | Render.com |
| Version Control | Git |

## 📱 API Endpoints

### User Management
```
POST   /register                 - Register new user
POST   /login                    - User login
GET    /dashboard/:userId        - Get user dashboard
```

### Booking Management
```
POST   /bookings                 - Create booking
GET    /bookings/:userId         - Get user bookings
```

### Payments
```
POST   /create-order             - Create Razorpay order
POST   /verify-payment           - Verify payment
POST   /upload-documents/:userId - Upload documents
```

### Admin
```
POST   /admin/login              - Admin login
GET    /admin/users              - Get all users
GET    /admin/bookings           - Get all bookings
GET    /admin/payments           - Get all payments
PUT    /admin/bookings/:id       - Update booking status
```

### Chatbot
```
POST   /api/chatbot              - AI chatbot endpoint
```

## 🛠️ Configuration Guide

### MongoDB Setup
1. Create cluster on MongoDB Atlas
2. Create database user
3. Get connection string
4. Update MONGODB_URI in .env

### Razorpay Setup
1. Create account on Razorpay
2. Get API keys from Settings
3. Update RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET

### Google Gemini API
1. Go to Google AI Studio
2. Create API key
3. Update GEMINI_API_KEY

### Admin Access
- **Default Username**: admin
- **Default Password**: admin123
- Access at: http://localhost:3000/admin

## 🌐 Deployment

### Deploy to Render

1. **Prepare Project**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <github-repo-url>
   git push -u origin main
   ```

2. **Create Render Service**
   - Go to render.com
   - Connect GitHub repository
   - Set build command: `npm install`
   - Set start command: `npm start`

3. **Add Environment Variables**
   - Add all .env variables in Render dashboard
   - Deploy

4. **Access Live Site**
   - Your site will be available at: `https://your-app.render.com`

## 🧪 Testing

### Manual Testing Checklist
- [ ] User registration works
- [ ] Login functionality
- [ ] Booking creation
- [ ] Razorpay payment processing
- [ ] Language toggle works
- [ ] Chatbot responds
- [ ] Admin dashboard accessible
- [ ] File uploads work
- [ ] Mobile responsiveness

### Test Credentials
- **User**: username: `testuser`, password: `Test@123`
- **Admin**: username: `admin`, password: `admin123`
- **Test Card**: 4111 1111 1111 1111 (Razorpay test mode)

## 🔐 Security Features

- ✅ Password hashing with bcrypt (10 rounds)
- ✅ MongoDB injection prevention
- ✅ CORS configuration
- ✅ Input validation and sanitization
- ✅ Razorpay signature verification
- ✅ Environment variable protection

## 📊 Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  email: String (unique),
  username: String (unique),
  password: String (hashed),
  phone: String,
  aadharNumber: String,
  drivingLicense: String,
  aadharUpload: String,
  drivingLicenseUpload: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Bookings Collection
```javascript
{
  _id: ObjectId,
  bookingId: String (UUID),
  userId: ObjectId (ref: User),
  email: String,
  fullName: String,
  phone: String,
  pickup: String,
  pickupDate: Date,
  dropoff: String,
  dropoffDate: Date,
  carType: String,
  carModel: String,
  totalPrice: Number,
  status: String (Pending Payment | Confirmed | Cancelled),
  paymentStatus: String (Pending | Completed | Failed),
  razorpayOrderId: String,
  razorpayPaymentId: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Payments Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  bookingId: ObjectId (ref: Booking),
  email: String,
  razorpayOrderId: String (unique),
  razorpayPaymentId: String,
  razorpaySignature: String,
  amount: Number,
  currency: String,
  status: String (Pending | Completed | Failed),
  paymentMethod: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🎯 Features Breakdown

### 1. Authentication System
- User registration with email verification
- Secure login with password hashing
- User session management
- Admin authentication

### 2. Booking Management
- Create/view/update bookings
- Date selection and validation
- Car type and model selection
- Booking status tracking

### 3. Payment Processing
- Razorpay integration
- Secure payment verification
- Transaction history
- Automatic booking confirmation

### 4. Multi-Language Support
- English (en)
- Hindi (hi)
- Real-time language switching
- Persistent language preference

### 5. AI Chatbot
- Google Gemini AI integration
- Natural language understanding
- Car recommendations
- Instant customer support
- Chat history

### 6. Admin Dashboard
- User management
- Booking management
- Payment tracking
- Booking status updates
- Analytics overview

## 🚨 Error Handling

### Common Errors & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| MongoDB connection failed | Invalid URI | Check .env MONGODB_URI |
| Razorpay key error | Invalid keys | Verify RAZORPAY_KEY_ID/SECRET |
| Chatbot not responding | Missing API key | Check GEMINI_API_KEY |
| Port 3000 in use | Another process | `npx kill-port 3000` |

## 📈 Performance Optimization

- ✅ Lazy loading for images
- ✅ CSS minification
- ✅ JavaScript bundling
- ✅ Database indexing
- ✅ API response caching
- ✅ Compression middleware

## ♿ Accessibility

- ✅ ARIA labels
- ✅ Keyboard navigation
- ✅ Color contrast compliance
- ✅ Screen reader support
- ✅ Form validation feedback

## 🎨 UI/UX Enhancements

The project includes recommendations for:
- Loading states
- Toast notifications
- Form validation feedback
- Responsive design
- Enhanced chatbot UI
- Accessibility improvements

See [UI_UX_IMPROVEMENTS.md](./UI_UX_IMPROVEMENTS.md) for detailed implementation guides.

## 📦 Dependencies

### Core Dependencies
- express: ^4.21.2
- mongoose: ^8.1.1
- bcrypt: ^5.1.1
- razorpay: ^2.9.1
- @google/generative-ai: ^0.3.0
- cors: ^2.8.5
- dotenv: ^16.4.5
- multer: ^1.4.5-lts.2

### Development Dependencies
- nodemon: ^3.0.1

## 🤝 Contributing

Contributions are welcome! Please feel free to:
1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open pull request

## 📝 License

This project is open source and available under the MIT License.

## 📞 Support

For issues or questions:
1. Check documentation files
2. Review error messages in console
3. Check database connection
4. Verify API credentials

## 🔄 Version History

### v2.0.0 (Current)
- ✅ MongoDB integration
- ✅ Razorpay payment gateway
- ✅ Multi-language support
- ✅ AI chatbot integration
- ✅ Admin dashboard
- ✅ Document upload
- ✅ Deployment guide

### v1.0.0
- Basic booking system
- JSON file storage
- Admin authentication

## 🎓 Learning Resources

- [Node.js Documentation](https://nodejs.org/docs)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Docs](https://docs.mongodb.com)
- [Razorpay Integration](https://razorpay.com/docs)
- [Google Gemini API](https://ai.google.dev)
- [Render Deployment](https://render.com/docs)

## 🚀 Next Steps

1. **Setup Development Environment** - Follow [QUICK_START_GUIDE.md](./QUICK_START_GUIDE.md)
2. **Configure External Services** - Get API keys and credentials
3. **Run Locally** - Test all features on localhost
4. **Deploy** - Follow [SETUP_AND_DEPLOYMENT_GUIDE.md](./SETUP_AND_DEPLOYMENT_GUIDE.md)
5. **Enhance UI/UX** - Implement suggestions from [UI_UX_IMPROVEMENTS.md](./UI_UX_IMPROVEMENTS.md)

## ✅ Checklist for Production

- [ ] All environment variables configured
- [ ] MongoDB connection tested
- [ ] Razorpay keys verified
- [ ] Gemini API key active
- [ ] Local testing completed
- [ ] Security review done
- [ ] Performance optimized
- [ ] Error handling tested
- [ ] Documentation reviewed
- [ ] Deployed to Render
- [ ] Live site tested

---

**Built with ❤️ for an Amazing Car Rental Experience**

**For detailed implementation steps, refer to the documentation files included in this project.**

**Questions? Start with [QUICK_START_GUIDE.md](./QUICK_START_GUIDE.md)**
