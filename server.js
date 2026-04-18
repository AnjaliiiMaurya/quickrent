require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const Razorpay = require("razorpay");
const crypto = require("crypto");

// Import Models
const User = require("./models/User");
const Booking = require("./models/Booking");
const Payment = require("./models/Payment");

// Import Chatbot Handler
const { handleChatbotRequest } = require("./routes/chatbot");

const app = express();
const PORT = process.env.PORT || 3000;

// Razorpay Instance
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());
app.use(express.static(path.join(__dirname, "Final project2")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Implicitly handle root get requests just in case static path caching misses index.html on Hostinger
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "Final project2", "index.html"));
});

const fs = require("fs");

// Ensure uploads directory exists to prevent Render 502 HTML crash on file upload
if (!fs.existsSync(path.join(__dirname, "uploads"))) {
    fs.mkdirSync(path.join(__dirname, "uploads"));
}

// Multer Storage for File Uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// **MongoDB Connection**
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    maxPoolSize: 10,
    minPoolSize: 5,
    serverSelectionTimeoutMS: 10000,
    socketTimeoutMS: 45000,
    connectTimeoutMS: 10000,
    family: 4
})
.then(() => console.log("✅ MongoDB connected successfully"))
.catch(err => {
    console.error("❌ MongoDB connection error:", err.message);
    console.error("Full error:", err);
});

// **Error Handling Middleware**
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "Internal server error" });
});

// ==================== HEALTH CHECK ====================

// **Health Check Endpoint**
app.get("/health", async (req, res) => {
    try {
        await User.findOne({}).maxTimeMS(2000);
        res.json({ 
            status: "✅ OK", 
            mongodb: "Connected",
            timestamp: new Date()
        });
    } catch (error) {
        res.status(503).json({ 
            status: "❌ Error", 
            mongodb: "Connection failed",
            error: error.message
        });
    }
});

// ==================== USER ROUTES ====================

// **User Registration**
app.post("/register", async (req, res) => {
    try {
        const { email, username, password, confirmPassword } = req.body;
        
        console.log("Registration request for:", { email, username });
        
        // Validation
        if (!email || !username || !password || !confirmPassword) {
            return res.status(400).json({ message: "All fields are required" });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({ message: "Passwords do not match" });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" });
        }

        // Check if user already exists
        console.log("Checking if user exists...");
        let user = await User.findOne({ $or: [{ username }, { email: email.toLowerCase() }] }).maxTimeMS(5000);
        if (user) {
            return res.status(400).json({ message: "Username or email already exists" });
        }

        // Hash password
        console.log("Hashing password...");
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        console.log("Creating new user...");
        user = new User({
            email: email.toLowerCase(),
            username,
            password: hashedPassword
        });

        console.log("Saving user to database...");
        await user.save();
        
        console.log("✅ User registered successfully:", user._id);
        res.status(201).json({ message: "User registered successfully", userId: user._id });
    } catch (error) {
        console.error("❌ Registration error:", error.message);
        if (error.name === 'MongooseError' && error.message.includes('buffering timed out')) {
            res.status(503).json({ message: "Database connection timeout. Please try again." });
        } else {
            res.status(500).json({ message: "Registration failed: " + error.message });
        }
    }
});


// **User Login**
app.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;
        
        if (!username || !password) {
            return res.status(400).json({ message: "Username and password are required" });
        }

        // Find user
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        res.status(200).json({
            message: "Login successful",
            userId: user._id,
            username: user.username,
            email: user.email
        });
    } catch (error) {
        console.error("Login error:", error.message);
        console.error("Full error:", error);
        res.status(500).json({ message: "Login failed: " + error.message });
    }
});


//  **Fetch User Dashboard Data**
app.get("/dashboard/:userId", async (req, res) => {
    try {
        const { userId } = req.params;

        // Validate MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({ message: "Invalid user ID" });
        }

        // Find user
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Fetch bookings and payments
        const bookings = await Booking.find({ userId });
        const payments = await Payment.find({ userId });

        res.json({
            userId: user._id,
            username: user.username,
            email: user.email,
            phone: user.phone,
            totalBookings: bookings.length,
            bookings,
            payments,
            documents: {
                aadharNumber: user.aadharNumber,
                drivingLicense: user.drivingLicense,
                aadharUpload: user.aadharUpload,
                drivingLicenseUpload: user.drivingLicenseUpload
            }
        });
    } catch (error) {
        console.error("Dashboard error:", error);
        res.status(500).json({ message: "Failed to fetch dashboard data" });
    }
});

// ==================== BOOKING ROUTES ====================

// **Create Booking**
app.post("/bookings", async (req, res) => {
    try {
        const { userId, fullName, email, phone, pickup, pickupDate, dropoff, dropoffDate, carType, carModel, totalPrice } = req.body;

        // Validation
        if (!userId || !fullName || !email || !phone || !pickup || !pickupDate || !dropoff || !dropoffDate || !carType || !carModel) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Check user exists
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Create booking
        const booking = new Booking({
            bookingId: uuidv4(),
            userId,
            email: email.toLowerCase(),
            fullName,
            phone,
            pickup,
            pickupDate,
            dropoff,
            dropoffDate,
            carType,
            carModel,
            totalPrice: totalPrice || 0,
            status: "Pending Payment",
            paymentStatus: "Pending"
        });

        await booking.save();
        res.status(201).json({ message: "Booking created", booking });
    } catch (error) {
        console.error("Booking error:", error);
        res.status(500).json({ message: "Failed to create booking" });
    }
});

// **Fetch User Bookings**
app.get("/bookings/:userId", async (req, res) => {
    try {
        const { userId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({ message: "Invalid user ID" });
        }

        const bookings = await Booking.find({ userId });
        res.json(bookings);
    } catch (error) {
        console.error("Fetch bookings error:", error);
        res.status(500).json({ message: "Failed to fetch bookings" });
    }
});

// ==================== RAZORPAY PAYMENT ROUTES ====================

// **Create Razorpay Order**
app.post("/create-order", async (req, res) => {
    try {
        const { bookingId, amount, email } = req.body;
        
        console.log("Create order request:", { bookingId, amount, email });

        if (!bookingId || !amount || !email) {
            console.error("Missing required fields");
            return res.status(400).json({ message: "Missing required fields" });
        }

        // Find booking
        const booking = await Booking.findById(bookingId);
        console.log("Booking found:", booking);
        
        if (!booking) {
            console.error("Booking not found for ID:", bookingId);
            return res.status(404).json({ message: "Booking not found" });
        }

        // Create Razorpay order
        const options = {
            amount: amount * 100, // Amount in paise
            currency: "INR",
            receipt: `bk_${Date.now()}`, // Shortened receipt (max 40 chars)
            notes: {
                bookingId: booking.bookingId,
                email: email
            }
        };

        console.log("Creating Razorpay order with options:", options);
        const order = await razorpay.orders.create(options);
        console.log("Razorpay order created:", order);

        // Save order ID to booking
        booking.razorpayOrderId = order.id;
        booking.status = "Pending Payment";
        await booking.save();

        // Create payment record
        const payment = new Payment({
            userId: booking.userId,
            bookingId: booking._id,
            email: email.toLowerCase(),
            razorpayOrderId: order.id,
            amount,
            status: "Pending"
        });

        await payment.save();

        res.json({
            orderId: order.id,
            amount: order.amount,
            currency: order.currency,
            keyId: process.env.RAZORPAY_KEY_ID
        });
    } catch (error) {
        console.error("Order creation error:", error.message);
        console.error("Full error:", error);
        res.status(500).json({ message: "Failed to create order: " + error.message });
    }
});

// **Verify Payment**
app.post("/verify-payment", async (req, res) => {
    try {
        const { razorpayOrderId, razorpayPaymentId, razorpaySignature, bookingId } = req.body;

        if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature || !bookingId) {
            return res.status(400).json({ message: "Missing payment details" });
        }

        // Verify signature
        const body = razorpayOrderId + "|" + razorpayPaymentId;
        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body)
            .digest("hex");

        if (expectedSignature !== razorpaySignature) {
            return res.status(400).json({ message: "Invalid payment signature" });
        }

        // Update booking
        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.status(404).json({ message: "Booking not found" });
        }

        booking.razorpayPaymentId = razorpayPaymentId;
        booking.paymentStatus = "Completed";
        booking.status = "Confirmed";
        await booking.save();

        // Update payment record
        await Payment.findOneAndUpdate(
            { razorpayOrderId },
            {
                razorpayPaymentId,
                razorpaySignature,
                status: "Completed"
            }
        );

        res.json({
            message: "Payment verified successfully",
            booking
        });
    } catch (error) {
        console.error("Payment verification error:", error);
        res.status(500).json({ message: "Payment verification failed" });
    }
});

// ==================== DOCUMENT UPLOAD ROUTES ====================

// **Upload Documents (Aadhar, Driving License)**
app.post("/upload-documents/:userId", upload.fields([
    { name: "aadharUpload" },
    { name: "drivingLicenseUpload" }
]), async (req, res) => {
    try {
        const { userId } = req.params;
        const { aadharNumber, drivingLicense } = req.body;

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({ message: "Invalid user ID" });
        }

        // Validate inputs
        if (!aadharNumber || !drivingLicense) {
            return res.status(400).json({ message: "Aadhar and Driving License details are required" });
        }

        if (!req.files || !req.files["aadharUpload"] || !req.files["drivingLicenseUpload"]) {
            return res.status(400).json({ message: "Both documents must be uploaded" });
        }

        // Update user
        const user = await User.findByIdAndUpdate(
            userId,
            {
                aadharNumber,
                drivingLicense,
                aadharUpload: req.files["aadharUpload"][0].filename,
                drivingLicenseUpload: req.files["drivingLicenseUpload"][0].filename,
                updatedAt: Date.now()
            },
            { new: true }
        );

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({ message: "Documents uploaded successfully", user });
    } catch (error) {
        console.error("Document upload error:", error);
        res.status(500).json({ message: "Failed to upload documents" });
    }
});

// ==================== ADMIN ROUTES ====================

// **Admin Login**
app.post("/admin/login", (req, res) => {
    try {
        const { username, password } = req.body;
        
        if (username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD) {
            res.status(200).json({ message: "Admin login successful", adminId: "admin" });
        } else {
            res.status(401).json({ message: "Invalid admin credentials" });
        }
    } catch (error) {
        console.error("Admin login error:", error);
        res.status(500).json({ message: "Admin login failed" });
    }
});

// **Admin Dashboard - Get All Users**
app.get("/admin/users", async (req, res) => {
    try {
        const users = await User.find({}).select("-password");
        res.json(users);
    } catch (error) {
        console.error("Fetch users error:", error);
        res.status(500).json({ message: "Failed to fetch users" });
    }
});

// **Admin Dashboard - Get All Bookings**
app.get("/admin/bookings", async (req, res) => {
    try {
        const bookings = await Booking.find({}).populate("userId", "username email aadharNumber drivingLicense aadharUpload drivingLicenseUpload");
        res.json(bookings);
    } catch (error) {
        console.error("Fetch bookings error:", error);
        res.status(500).json({ message: "Failed to fetch bookings" });
    }
});

// **Admin Dashboard - Get All Payments**
app.get("/admin/payments", async (req, res) => {
    try {
        const payments = await Payment.find({}).populate("userId", "username email").populate("bookingId");
        res.json(payments);
    } catch (error) {
        console.error("Fetch payments error:", error);
        res.status(500).json({ message: "Failed to fetch payments" });
    }
});

// **Admin Dashboard - Update Booking Status**
app.put("/admin/bookings/:bookingId", async (req, res) => {
    try {
        const { bookingId } = req.params;
        const { status } = req.body;

        if (!["Confirmed", "Cancelled", "Completed"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        const booking = await Booking.findByIdAndUpdate(
            bookingId,
            { status, updatedAt: Date.now() },
            { new: true }
        );

        if (!booking) {
            return res.status(404).json({ message: "Booking not found" });
        }

        res.json({ message: "Booking updated", booking });
    } catch (error) {
        console.error("Update booking error:", error);
        res.status(500).json({ message: "Failed to update booking" });
    }
});

// **Admin Dashboard Page**
app.get("/admin", (req, res) => {
    res.sendFile(path.join(__dirname, "Final project2", "admin-login.html"));
});

// ==================== CHATBOT ROUTES ====================

// **AI Chatbot API**
app.post("/api/chatbot", handleChatbotRequest);

// ==================== SERVER START ====================
app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
    console.log(`📊 Admin panel at http://localhost:${PORT}/admin`);
});
