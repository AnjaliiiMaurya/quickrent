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

function combineDateAndTime(dateValue, timeValue) {
    if (!dateValue) return '';
    return `${dateValue}T${timeValue || '00:00'}`;
}

async function uploadVerificationDocuments(userId, formData) {
    const documentData = new FormData();
    documentData.append('aadharNumber', formData.get('aadharNumber'));
    documentData.append('drivingLicense', formData.get('drivingLicense'));
    documentData.append('aadharUpload', formData.get('aadharUpload'));
    documentData.append('drivingLicenseUpload', formData.get('drivingLicenseUpload'));

    const response = await fetch(`/upload-documents/${userId}`, {
        method: 'POST',
        body: documentData
    });

    const result = await response.json();
    if (!response.ok) {
        throw new Error(result.message || 'Document verification upload failed');
    }

    return result;
}

// Confirm booking function (to be called from booking.html)
async function confirmBookingWithPayment() {
    const form = document.getElementById('bookingForm');
    const carModelSelect = document.getElementById('carModel');
    const selectedModelOption = carModelSelect?.selectedOptions[0];
    
    // Get form data
    const formData = new FormData(form);
    const userId = localStorage.getItem('userId');
    const bookingData = {
        userId,
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        pickup: formData.get('pickup'),
        pickupDate: combineDateAndTime(formData.get('pickupDate'), formData.get('pickupTime')),
        dropoff: formData.get('dropoff'),
        dropoffDate: combineDateAndTime(formData.get('dropoffDate'), formData.get('dropoffTime')),
        carType: selectedModelOption?.dataset.type || formData.get('carType'),
        carModel: selectedModelOption?.value || formData.get('carModel'),
        totalPrice: parseFloat(formData.get('totalPrice')) || 0
    };

    try {
        await uploadVerificationDocuments(userId, formData);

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
        alert(error.message || 'Failed to create booking');
        return false;
    }
}
