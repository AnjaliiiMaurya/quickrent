// Simple Q&A Chatbot - Works on ALL pages
class RentalCarChatbot {
    constructor() {
        this.isOpen = false;
        this.qaDatabase = {
            "hello": "Hello, how can I help you?",
            "hi": "Hi, how can I assist you today?",
            "help": "Ask me about: pricing, booking, payment, cars, documents, support, and more.",
            "hours": "We are open 24/7.",
            "offers": "Get 20% off on your first booking.",
            "location": "We provide services in multiple cities. Please enter your location to check availability.",
            "contact": "You can contact our support team anytime through the website.",
            "about": "We provide reliable and affordable car rental services.",
            "booking": "You can book a car by selecting your preferred vehicle and confirming your booking.",
            "cancel": "You can cancel your booking before the scheduled time. Cancellation charges may apply.",
            "modify": "You can modify your booking details before the trip starts.",
            "availability": "Car availability depends on your selected location and dates.",
            "payment": "We support online payments via UPI, debit cards, credit cards, and net banking.",
            "secure": "All payments are processed through secure payment gateways.",
            "refund": "Refunds are processed as per our cancellation policy.",
            "advance": "Advance payment is required to confirm your booking.",
            "cars": "We offer a wide range of cars including hatchbacks, sedans, SUVs, and luxury vehicles.",
            "family": "SUVs like Ertiga and Innova are suitable for family trips.",
            "budget": "Hatchbacks like Alto and WagonR are good for budget travel.",
            "luxury": "Luxury cars like BMW and Audi are available for premium experience.",
            "documents": "You need a valid driving license and ID proof to rent a car.",
            "license": "A valid driving license is mandatory.",
            "age": "You must be at least 18 years old to rent a car.",
            "support": "Our support team is available 24/7 to assist you.",
            "breakdown": "In case of breakdown, we provide immediate assistance.",
            "driver": "Driver service is available on request with additional charges.",
            "thanks": "You are welcome.",
            "bye": "Thank you for visiting. Have a great day.",
            "4 people": "A sedan like Swift Dzire or Honda Amaze is suitable for 4 people.",
            "6 people": "For 6 members, you can choose an SUV like Ertiga or Innova.",
            "long trip": "For long trips, SUVs like Innova or Creta are recommended.",
            "cheap car": "Hatchbacks like Alto and WagonR are budget-friendly options.",
            "family trip": "SUVs like Ertiga and Innova are best for family trips.",
            "default": "Type 'help' for options or ask me anything about car rental!"
        };
    }

    init() {
        this.createUI();
        this.setupEventListeners();
    }

    createUI() {
        const botBtn = document.createElement('button');
        botBtn.id = 'chatbot-toggle-btn';
        botBtn.innerHTML = '🤖';
        botBtn.style.cssText = `position: fixed; bottom: 30px; left: 30px; width: 60px; height: 60px; border-radius: 50%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; font-size: 30px; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.3); z-index: 9998; transition: all 0.3s;`;
        botBtn.onmouseover = () => botBtn.style.transform = 'scale(1.1)';
        botBtn.onmouseout = () => botBtn.style.transform = 'scale(1)';

        const chatBox = document.createElement('div');
        chatBox.id = 'chatbot-container';
        chatBox.style.cssText = `position: fixed; bottom: 110px; left: 30px; width: 350px; height: 500px; background: white; border-radius: 10px; box-shadow: 0 4px 20px rgba(0,0,0,0.2); z-index: 9999; border: 2px solid #667eea; display: none; flex-direction: column; font-family: Arial, sans-serif;`;

        chatBox.innerHTML = `
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 15px; display: flex; justify-content: space-between; align-items: center; border-radius: 8px 8px 0 0;">
                <h3 style="margin: 0; font-size: 16px;">🤖 QuickRent Bot</h3>
                <button id="chatbot-close-btn" style="background: none; border: none; color: white; font-size: 24px; cursor: pointer; padding: 0;">×</button>
            </div>
            <div id="chatbot-messages" style="flex: 1; overflow-y: auto; padding: 15px; background: #f5f5f5;"></div>
            <div style="padding: 10px; border-top: 1px solid #ddd; display: flex; gap: 8px;">
                <input type="text" id="chatbot-input" placeholder="Ask me..." style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 5px;"/>
                <button id="chatbot-send-btn" style="background: #667eea; color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer; font-weight: bold;">Send</button>
            </div>
        `;

        document.body.appendChild(botBtn);
        document.body.appendChild(chatBox);

        setTimeout(() => {
            this.addMessage("bot", "Hi! Type 'help' for options!");
        }, 300);
    }

    setupEventListeners() {
        document.getElementById('chatbot-toggle-btn').addEventListener('click', () => this.toggle());
        document.getElementById('chatbot-close-btn').addEventListener('click', () => this.toggle());
        document.getElementById('chatbot-send-btn').addEventListener('click', () => this.send());
        document.getElementById('chatbot-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.send();
        });
    }

    toggle() {
        this.isOpen = !this.isOpen;
        document.getElementById('chatbot-container').style.display = this.isOpen ? 'flex' : 'none';
        if (this.isOpen) document.getElementById('chatbot-input').focus();
    }

    send() {
        const input = document.getElementById('chatbot-input');
        const msg = input.value.trim();
        if (!msg) return;

        this.addMessage("user", msg);
        input.value = "";
        const response = this.getResponse(msg);
        setTimeout(() => this.addMessage("bot", response), 300);
    }

    getResponse(msg) {
        const lower = msg.toLowerCase();
        for (let key in this.qaDatabase) {
            if (lower.includes(key) || lower === key) {
                return this.qaDatabase[key];
            }
        }
        return this.qaDatabase["default"];
    }

    addMessage(sender, text) {
        const msgsDiv = document.getElementById('chatbot-messages');
        const msgEl = document.createElement('div');
        msgEl.style.cssText = `margin-bottom: 10px; padding: 10px; border-radius: 8px; max-width: 85%; word-wrap: break-word; white-space: pre-wrap; ${sender === 'user' ? 'background: #667eea; color: white; margin-left: auto;' : 'background: #e8e8e8; color: #333;'}`;
        msgEl.textContent = text;
        msgsDiv.appendChild(msgEl);
        msgsDiv.scrollTop = msgsDiv.scrollHeight;
    }
}

// Init on all pages
document.addEventListener('DOMContentLoaded', () => {
    const bot = new RentalCarChatbot();
    bot.init();
});
