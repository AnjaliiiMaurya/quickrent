// Multi-Language Support System
const translations = {
    en: {
        // Navigation
        "nav_home": "Home",
        "nav_cars": "Cars",
        "nav_booking": "Booking",
        "nav_about": "About",
        "nav_contact": "Contact",
        "nav_dashboard": "Dashboard",
        "nav_logout": "Logout",
        "nav_login": "Login",

        // Home Page
        "home_label": "Adventure Awaits-Rent & Explore!",
        "home_title": "Explore the World with our car rentals!",
        "home_desc": "Welcome to QuickRent, your trusted car rental partner for a smooth and hassle-free journey. Whether you're traveling for business or leisure, we offer a wide range of reliable vehicles to match your needs. Enjoy a seamless booking process, competitive pricing, and top-notch service for a stress-free ride. With QuickRent, your perfect car is just a click away.",
        "cars_explore": "Explore Fleet",
        "company_title": "Driven by Trust, Preferred by Travelers",
        "feature_title": "Discover Our Vehicle Categories",
        "feature_desc": "Find the perfect ride for every journey, from economy to luxury. Explore our diverse car categories!",
        "booking_title": "Book Your Car Rental",
        "booking_full_name": "Full Name",
        "booking_email": "Email",
        "booking_phone": "Phone Number",
        "booking_pickup": "Pickup Location",
        "booking_pickup_date": "Pickup Date",
        "booking_pickup_time": "Pickup Time",
        "booking_dropoff": "Dropoff Location",
        "booking_dropoff_date": "Dropoff Date",
        "booking_dropoff_time": "Dropoff Time",
        "booking_car_type": "Car Type",
        "booking_car_model": "Car Model",
        "booking_total_price": "Total Price",
        "booking_confirm": "Confirm Booking",
        "booking_cancel": "Cancel",
        "booking_select_car": "Select a car",
        "verification_title": "Document Verification",
        "verification_aadhar_number": "Aadhar Number",
        "verification_aadhar_upload": "Upload Aadhar Card",
        "verification_dl_number": "Driving License Number",
        "verification_dl_upload": "Upload Driving License",
        "car_economy_short": "Economy",
        "car_sedan_short": "Sedan",
        "car_suv_short": "SUV",
        "car_luxury_short": "Luxury",
        "car_electric_short": "Electric",

        // Dashboard
        "dashboard_title": "User Dashboard",
        "dashboard_bookings": "My Bookings",
        "dashboard_payments": "Payment History",
        "dashboard_profile": "Profile",
        "dashboard_documents": "My Documents",
        "dashboard_edit_profile": "Edit Profile",
        "dashboard_no_bookings": "No bookings yet",

        // Auth
        "auth_login": "Login",
        "auth_register": "Register",
        "auth_email": "Email Address",
        "auth_username": "Username",
        "auth_password": "Password",
        "auth_confirm_password": "Confirm Password",
        "auth_login_btn": "Login",
        "auth_register_btn": "Register",
        "auth_no_account": "Don't have an account?",
        "auth_have_account": "Already have an account?",

        // Admin
        "admin_title": "Admin Dashboard",
        "admin_users": "Users",
        "admin_bookings": "Bookings",
        "admin_payments": "Payments",
        "admin_logout": "Logout",
        "admin_edit": "Edit",
        "admin_delete": "Delete",
        "admin_view": "View",

        // Common
        "common_success": "Success",
        "common_error": "Error",
        "common_loading": "Loading...",
        "common_submit": "Submit",
        "common_cancel": "Cancel",
        "common_close": "Close",
        "common_language": "Language",

        // Chatbot
        "chatbot_title": "Rental Car Assistant",
        "chatbot_placeholder": "Ask me about cars, prices, availability...",

        // Testimonials
        "testimonial_title": "What Our Customers Say",
        "testimonial_1": "Renting a car from this service was an amazing experience! The booking process was smooth, and the vehicle was in excellent condition. Highly recommended!",
        "testimonial_1_name": "Sarah Jonas",
        "testimonial_1_role": "Frequent Traveler",
        "testimonial_2": "Great customer service and well-maintained cars. I had a hassle-free experience, and the pricing was very reasonable. Will definitely use again!",
        "testimonial_2_name": "Michael Davis",
        "testimonial_2_role": "Business Professional",
        "testimonial_3": "A fantastic rental experience! The pickup and drop-off were seamless, and the car was spotless. Perfect for my weekend getaway!",
        "testimonial_3_name": "Emma Carter",
        "testimonial_3_role": "Weekend Explorer",

        // Newsletter
        "newsletter_title": "Get the latest updates",
        "newsletter_desc": "Sign up for our newsletter",
        "newsletter_email": "email",
        "newsletter_button": "Send",

        // Privacy
        "privacy_agree": "By signing up to our newsletter you agree to our",
        "privacy_terms": "Terms of service",
        "privacy_and": "and",
        "privacy_policy": "Privacy Policy",

        // Cars
        "car_economy": "Economy Cars",
        "car_sedan": "Sedans",
        "car_suv": "SUVs & Crossovers",
        "car_luxury": "Luxury Cars",
        "car_mpv": "MPVs",
        "car_electric": "Electric & Hybrid Cars",
        
        // Pricing
        "price_economy": "starting from ₹200/hour",
        "price_sedan": "starting from ₹500/hour",
        "price_suv": "starting from ₹1000/hour",
        "price_luxury": "starting from ₹2000/hour",
        "price_mpv": "starting from ₹600/hour",
        "price_electric": "starting from ₹300/hour",
        "footer_cars": "Category Of Cars",
        "footer_economy": "Economy Cars",
        "footer_suvs": "SUVs & Crossovers",
        "footer_sedan": "Sedan Cars",
        "footer_luxury": "Luxury & Premium Cars",
        "footer_company": "Company",
        "footer_home": "Home",
        "footer_about": "About",
        "footer_login": "Login",
        "footer_booking": "Booking",
        "footer_support": "Support",
        "footer_contact": "Contact",
        "footer_faq": "Frequently Asked Questions",
        "footer_help": "Help Center",
        "footer_legal": "Legal",
        "footer_terms": "Terms & Conditions",
        "footer_privacy": "Privacy Policy",
        "footer_cookie": "Cookie Settings",
        "footer_tagline": "Drive Your Dreams, Anytime, Anywhere.",
        "footer_copyright": "© 2025 - Present QuickRent. All rights reserved."
    },
    hi: {
        // Navigation
        "nav_home": "होम",
        "nav_cars": "कार",
        "nav_booking": "बुकिंग",
        "nav_about": "परिचय",
        "nav_contact": "संपर्क",
        "nav_dashboard": "डैशबोर्ड",
        "nav_logout": "लॉगआउट",
        "nav_login": "लॉगिन",

        // Home Page
        "home_label": "साहसिक कार्य प्रतीक्षा - किराया और अन्वेषण करें!",
        "home_title": "हमारी कार किराए पर लेकर दुनिया का अन्वेषण करें!",
        "home_desc": "QuickRent में आपका स्वागत है, आपका विश्वसनीय कार किराया भागीदार एक सुगम और परेशानी-मुक्त यात्रा के लिए। चाहे आप व्यावसायिक हों या आनंद के लिए यात्रा कर रहे हों, हम आपकी जरूरतों को पूरा करने के लिए विस्तृत वाहनों की पेशकश करते हैं। एक निर्बाध बुकिंग प्रक्रिया, प्रतिस्पर्धी मूल्य निर्धारण, और शीर्ष-पायदान सेवा का आनंद लें। QuickRent के साथ, आपकी सही कार बस एक क्लिक दूर है।",
        "cars_explore": "बेड़े का अन्वेषण करें",
        "company_title": "विश्वास द्वारा संचालित, यात्रियों द्वारा पसंद",
        "feature_title": "अपने वाहन श्रेणियों की खोज करें",
        "feature_desc": "हर यात्रा के लिए सही सवारी खोजें, अर्थव्यवस्था से लेकर विलासिता तक। हमारी विविध कार श्रेणियों का अन्वेषण करें!",
        "booking_title": "हमारी कार किराया बुक करें",
        "booking_full_name": "पूरा नाम",
        "booking_email": "ईमेल",
        "booking_phone": "फोन नंबर",
        "booking_pickup": "पिकअप स्थान",
        "booking_pickup_date": "पिकअप तारीख",
        "booking_pickup_time": "पिकअप समय",
        "booking_dropoff": "ड्रॉपऑफ स्थान",
        "booking_dropoff_date": "ड्रॉपऑफ तारीख",
        "booking_dropoff_time": "ड्रॉपऑफ समय",
        "booking_car_type": "कार का प्रकार",
        "booking_car_model": "कार मॉडल",
        "booking_total_price": "कुल कीमत",
        "booking_confirm": "बुकिंग की पुष्टि करें",
        "booking_cancel": "रद्द करें",
        "booking_select_car": "कार चुनें",
        "verification_title": "दस्तावेज़ सत्यापन",
        "verification_aadhar_number": "आधार नंबर",
        "verification_aadhar_upload": "आधार कार्ड अपलोड करें",
        "verification_dl_number": "ड्राइविंग लाइसेंस नंबर",
        "verification_dl_upload": "ड्राइविंग लाइसेंस अपलोड करें",
        "car_economy_short": "इकोनॉमी",
        "car_sedan_short": "सेडान",
        "car_suv_short": "एसयूवी",
        "car_luxury_short": "लक्ज़री",
        "car_electric_short": "इलेक्ट्रिक",

        // Dashboard
        "dashboard_title": "उपयोगकर्ता डैशबोर्ड",
        "dashboard_bookings": "मेरी बुकिंग",
        "dashboard_payments": "भुगतान इतिहास",
        "dashboard_profile": "प्रोफाइल",
        "dashboard_documents": "मेरे दस्तावेज़",
        "dashboard_edit_profile": "प्रोफाइल संपादित करें",
        "dashboard_no_bookings": "अभी तक कोई बुकिंग नहीं",

        // Auth
        "auth_login": "लॉगिन",
        "auth_register": "रजिस्टर",
        "auth_email": "ईमेल पता",
        "auth_username": "उपयोगकर्ता नाम",
        "auth_password": "पासवर्ड",
        "auth_confirm_password": "पासवर्ड की पुष्टि करें",
        "auth_login_btn": "लॉगिन",
        "auth_register_btn": "रजिस्टर",
        "auth_no_account": "खाता नहीं है?",
        "auth_have_account": "पहले से खाता है?",

        // Admin
        "admin_title": "प्रशासन डैशबोर्ड",
        "admin_users": "उपयोगकर्ता",
        "admin_bookings": "बुकिंग",
        "admin_payments": "भुगतान",
        "admin_logout": "लॉगआउट",
        "admin_edit": "संपादित करें",
        "admin_delete": "हटाएं",
        "admin_view": "देखें",

        // Common
        "common_success": "सफलता",
        "common_error": "त्रुटि",
        "common_loading": "लोड हो रहा है...",
        "common_submit": "जमा करें",
        "common_cancel": "रद्द करें",
        "common_close": "बंद करें",
        "common_language": "भाषा",

        // Chatbot
        "chatbot_title": "किराये की कार सहायक",
        "chatbot_placeholder": "मुझसे कारों, कीमतों, उपलब्धता के बारे में पूछें...",

        // Testimonials
        "testimonial_title": "हमारे ग्राहक क्या कहते हैं",
        "testimonial_1": "इस सेवा से कार किराया लेना एक अद्भुत अनुभव था! बुकिंग प्रक्रिया सुचारू थी, और वाहन उत्कृष्ट स्थिति में था। अत्यधिक अनुशंसित!",
        "testimonial_1_name": "सारा जोनास",
        "testimonial_1_role": "बार-बार यात्रा करने वाले",
        "testimonial_2": "बहुत अच्छी ग्राहक सेवा और अच्छी तरह से रखी गई कारें। मेरे पास एक परेशानी मुक्त अनुभव था, और कीमत बहुत उचित थी। निश्चित रूप से फिर से उपयोग करूंगा!",
        "testimonial_2_name": "माइकल डेविस",
        "testimonial_2_role": "व्यावसायिक पेशेवर",
        "testimonial_3": "एक शानदार किराया अनुभव! पिकअप और ड्रॉप-ऑफ निर्बाध थे, और कार बिल्कुल साफ थी। मेरी सप्ताहांत की यात्रा के लिए सही!",
        "testimonial_3_name": "एम्मा कार्टर",
        "testimonial_3_role": "सप्ताहांत अन्वेषक",

        // Newsletter
        "newsletter_title": "नवीनतम अपडेट प्राप्त करें",
        "newsletter_desc": "हमारे न्यूजलेटर के लिए साइन अप करें",
        "newsletter_email": "ईमेल",
        "newsletter_button": "भेजें",

        // Privacy
        "privacy_agree": "हमारे न्यूजलेटर के लिए साइन अप करके आप हमारे से सहमत हैं",
        "privacy_terms": "सेवा की शर्तें",
        "privacy_and": "और",
        "privacy_policy": "गोपनीयता नीति",

        // Cars
        "car_economy": "अर्थव्यवस्था कारें",
        "car_sedan": "सेडान",
        "car_suv": "एसयूवी और क्रॉसओवर",
        "car_luxury": "लग्जरी कारें",
        "car_mpv": "एमपीवी",
        "car_electric": "इलेक्ट्रिक और हाइब्रिड कारें",
        
        // Pricing
        "price_economy": "₹200/घंटा से शुरू",
        "price_sedan": "₹500/घंटा से शुरू",
        "price_suv": "₹1000/घंटा से शुरू",
        "price_luxury": "₹2000/घंटा से शुरू",
        "price_mpv": "₹600/घंटा से शुरू",
        "price_electric": "₹300/घंटा से शुरू",
        "footer_cars": "कार श्रेणियां",
        "footer_economy": "अर्थव्यवस्था कारें",
        "footer_suvs": "एसयूवी और क्रॉसओवर",
        "footer_sedan": "सेडान कारें",
        "footer_luxury": "लग्जरी और प्रीमियम कारें",
        "footer_company": "कंपनी",
        "footer_home": "होम",
        "footer_about": "परिचय",
        "footer_login": "लॉगिन",
        "footer_booking": "बुकिंग",
        "footer_support": "समर्थन",
        "footer_contact": "संपर्क",
        "footer_faq": "अक्सर पूछे जाने वाले सवाल",
        "footer_help": "सहायता केंद्र",
        "footer_legal": "कानूनी",
        "footer_terms": "शर्तें और शर्तें",
        "footer_privacy": "गोपनीयता नीति",
        "footer_cookie": "कुकी सेटिंग्स",
        "footer_tagline": "अपने सपनों की ड्राइव, कभी भी, कहीं भी।",
        "footer_copyright": "© 2025 - वर्तमान QuickRent। सर्वाधिकार सुरक्षित।"
    }
};

class LanguageManager {
    constructor() {
        this.currentLanguage = localStorage.getItem('language') || 'en';
        this.init();
    }

    // Initialize language manager
    init() {
        this.applyLanguage(this.currentLanguage);
        this.setupLanguageToggle();
    }

    // Set current language
    setLanguage(lang) {
        if (translations[lang]) {
            this.currentLanguage = lang;
            localStorage.setItem('language', lang);
            this.applyLanguage(lang);
        }
    }

    // Apply language to all elements
    applyLanguage(lang) {
        const elements = document.querySelectorAll('[data-i18n]');
        console.log('Found elements with data-i18n:', elements.length);
        
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            
            // Get translation
            let translatedText = null;
            if (translations[lang] && translations[lang][key]) {
                translatedText = translations[lang][key];
            } else if (translations['en'] && translations['en'][key]) {
                translatedText = translations['en'][key];
            }
            
            if (translatedText) {
                if (element.tagName === 'INPUT' && ['submit', 'button', 'reset'].includes(element.type)) {
                    element.value = translatedText;
                } else if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translatedText;
                } else {
                    element.textContent = translatedText;
                }
                console.log(`Translated ${key} to:`, translatedText);
            }
        });

        // Update document language
        document.documentElement.lang = lang;
    }

    // Get translation
    translate(key) {
        return translations[this.currentLanguage]?.[key] || translations['en']?.[key] || key;
    }

    // Setup language toggle button
    setupLanguageToggle() {
        const toggleBtn = document.getElementById('languageToggle');
        if (toggleBtn) {
            // Set initial button text based on current language
            this.updateToggleButtonText();
            
            // Add click listener
            toggleBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleLanguage();
            });
        }
    }

    // Update toggle button text
    updateToggleButtonText() {
        const toggleBtn = document.getElementById('languageToggle');
        if (toggleBtn) {
            toggleBtn.textContent = this.currentLanguage === 'en' ? 'हिन्दी' : 'English';
        }
    }

    // Toggle between languages
    toggleLanguage() {
        const newLang = this.currentLanguage === 'en' ? 'hi' : 'en';
        this.setLanguage(newLang);
        this.updateToggleButtonText();
        console.log('Language switched to:', newLang);
    }
}

// Initialize language manager when DOM is ready
function initializeLanguageManager() {
    if (!window.languageManager) {
        window.languageManager = new LanguageManager();
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeLanguageManager);
} else {
    initializeLanguageManager();
}

// Helper function to get translated text
function t(key) {
    return window.languageManager?.translate(key) || key;
}
