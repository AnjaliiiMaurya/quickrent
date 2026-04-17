// Razorpay Payment Handler
class RazorpayPaymentHandler {
    constructor() {
        this.orderId = null;
        this.bookingId = null;
        this.userId = null;
    }

    // Initialize Razorpay payment
    async initiatePayment(bookingId, amount, email, userName) {
        try {
            this.bookingId = bookingId;
            this.userId = localStorage.getItem('userId');

            // Create order
            const response = await fetch('/create-order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    bookingId: bookingId,
                    amount: amount,
                    email: email
                })
            });

            const data = await response.json();
            if (!response.ok) {
                alert('Error creating order: ' + data.message);
                return false;
            }

            this.orderId = data.orderId;

            // Open Razorpay Checkout
            const options = {
                key: data.keyId,
                amount: data.amount,
                currency: data.currency,
                order_id: data.orderId,
                name: "Rental Car Management System",
                description: "Car Booking Payment",
                prefill: {
                    name: userName,
                    email: email
                },
                handler: this.handlePaymentSuccess.bind(this),
                modal: {
                    ondismiss: () => {
                        alert('Payment cancelled');
                    }
                }
            };

            const razorpay = new Razorpay(options);
            razorpay.open();

        } catch (error) {
            console.error('Payment initiation error:', error);
            alert('Failed to initiate payment');
            return false;
        }
    }

    // Handle successful payment
    async handlePaymentSuccess(response) {
        try {
            // Verify payment with backend
            const verifyResponse = await fetch('/verify-payment', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    razorpayOrderId: response.razorpay_order_id,
                    razorpayPaymentId: response.razorpay_payment_id,
                    razorpaySignature: response.razorpay_signature,
                    bookingId: this.bookingId
                })
            });

            const data = await verifyResponse.json();

            if (verifyResponse.ok) {
                alert('Payment successful! Your booking is confirmed.');
                // Redirect to dashboard or booking confirmation page
                setTimeout(() => {
                    window.location.href = `/dashboard.html?userId=${this.userId}`;
                }, 1500);
                return true;
            } else {
                alert('Payment verification failed: ' + data.message);
                return false;
            }

        } catch (error) {
            console.error('Payment verification error:', error);
            alert('Failed to verify payment');
            return false;
        }
    }
}

// Initialize payment handler
const paymentHandler = new RazorpayPaymentHandler();

// Confirm booking function (to be called from booking.html)
async function confirmBookingWithPayment() {
    const form = document.getElementById('bookingForm');
    
    // Get form data
    const formData = new FormData(form);
    const bookingData = {
        userId: localStorage.getItem('userId'),
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        pickup: formData.get('pickup'),
        pickupDate: formData.get('pickupDate'),
        dropoff: formData.get('dropoff'),
        dropoffDate: formData.get('dropoffDate'),
        carType: formData.get('carType'),
        carModel: formData.get('carModel'),
        totalPrice: parseFloat(formData.get('totalPrice')) || 0
    };

    try {
        // Create booking
        const bookingResponse = await fetch('/bookings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(bookingData)
        });

        const bookingResult = await bookingResponse.json();

        if (!bookingResponse.ok) {
            alert('Booking creation failed: ' + bookingResult.message);
            return false;
        }

        const booking = bookingResult.booking;
        const amount = bookingData.totalPrice;

        // Proceed to payment
        if (amount > 0) {
            await paymentHandler.initiatePayment(
                booking._id,
                amount,
                bookingData.email,
                bookingData.fullName
            );
        } else {
            alert('Please enter a valid booking amount');
            return false;
        }

    } catch (error) {
        console.error('Booking error:', error);
        alert('Failed to create booking');
        return false;
    }
}
