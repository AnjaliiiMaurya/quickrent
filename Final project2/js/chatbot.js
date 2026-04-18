// AI chatbot with local JSON fallback - Works on ALL pages.
class RentalCarChatbot {
    constructor() {
        this.isOpen = false;
        this.isSending = false;
        this.history = [];
        this.qaDatabase = {
            "hello": "Hello, how can I help you?",
            "hi": "Hi, how can I assist you today?",
            "help": "Ask me about pricing, booking, payment, cars, documents, support, and more.",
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
            "cars": "We offer a wide range of cars including hatchbacks, sedans, SUVs, luxury cars, MPVs, and electric vehicles.",
            "family": "SUVs and MPVs like Ertiga, Innova, Creta, and XUV700 are suitable for family trips.",
            "budget": "Hatchbacks and economy cars like Alto, Kwid, and Tiago are good for budget travel.",
            "luxury": "Luxury cars like BMW, Audi, Mercedes, Jaguar, Lexus, and Volvo are available for premium trips.",
            "documents": "You need a valid driving license and ID proof to rent a car.",
            "license": "A valid driving license is mandatory.",
            "age": "You must be at least 18 years old to rent a car.",
            "support": "Our support team is available 24/7 to assist you.",
            "breakdown": "In case of breakdown, we provide immediate assistance.",
            "driver": "Driver service is available on request with additional charges.",
            "thanks": "You are welcome.",
            "bye": "Thank you for visiting. Have a great day.",
            "4 people": "A sedan like Swift Dzire, Honda Amaze, Honda City, or Verna is suitable for 4 people.",
            "6 people": "For 6 members, you can choose an MPV or SUV like Ertiga, Innova, Carens, or XUV700.",
            "long trip": "For long trips, SUVs and MPVs like Innova, Creta, Fortuner, or Ertiga are recommended.",
            "cheap car": "Economy cars like Alto, Kwid, Celerio, and Tiago are budget-friendly options.",
            "family trip": "SUVs and MPVs like Ertiga, Innova, Creta, Carens, and XUV700 are best for family trips.",
            "default": "I can help with car suggestions, booking steps, payment, documents, and support."
        };
    }

    init() {
        this.createUI();
        this.setupEventListeners();
    }

    createUI() {
        const botBtn = document.createElement("button");
        botBtn.id = "chatbot-toggle-btn";
        botBtn.textContent = "AI";
        botBtn.style.cssText = "position: fixed; bottom: 30px; left: 30px; width: 60px; height: 60px; border-radius: 50%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; font-size: 24px; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.3); z-index: 9998; transition: all 0.3s; font-weight: bold;";
        botBtn.onmouseover = () => botBtn.style.transform = "scale(1.1)";
        botBtn.onmouseout = () => botBtn.style.transform = "scale(1)";

        const chatBox = document.createElement("div");
        chatBox.id = "chatbot-container";
        chatBox.style.cssText = "position: fixed; bottom: 110px; left: 30px; width: 350px; height: 500px; background: white; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.2); z-index: 9999; border: 2px solid #667eea; display: none; flex-direction: column; font-family: Arial, sans-serif;";

        chatBox.innerHTML = `
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 15px; display: flex; justify-content: space-between; align-items: center; border-radius: 6px 6px 0 0;">
                <h3 style="margin: 0; font-size: 16px;">AI QuickRent Bot</h3>
                <button id="chatbot-close-btn" style="background: none; border: none; color: white; font-size: 24px; cursor: pointer; padding: 0;">x</button>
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
            this.addMessage("bot", "Hi! Ask me about cars, pricing, booking, payments, or documents.");
        }, 300);
    }

    setupEventListeners() {
        document.getElementById("chatbot-toggle-btn").addEventListener("click", () => this.toggle());
        document.getElementById("chatbot-close-btn").addEventListener("click", () => this.toggle());
        document.getElementById("chatbot-send-btn").addEventListener("click", () => this.send());
        document.getElementById("chatbot-input").addEventListener("keypress", (event) => {
            if (event.key === "Enter") this.send();
        });
    }

    toggle() {
        this.isOpen = !this.isOpen;
        document.getElementById("chatbot-container").style.display = this.isOpen ? "flex" : "none";
        if (this.isOpen) document.getElementById("chatbot-input").focus();
    }

    async send() {
        if (this.isSending) return;

        const input = document.getElementById("chatbot-input");
        const msg = input.value.trim();
        if (!msg) return;

        this.addMessage("user", msg);
        this.history.push({ role: "user", message: msg });
        input.value = "";

        this.isSending = true;
        this.setInputState(false);
        const botMessage = this.addMessage("bot", "Thinking...");

        try {
            const response = await this.getAiResponse(msg);
            botMessage.textContent = `[AI] ${response}`;
            this.history.push({ role: "bot", message: response });
        } catch (error) {
            console.warn("AI chatbot unavailable, using local fallback:", error);
            const fallbackResponse = this.getLocalResponse(msg);
            botMessage.textContent = `[Fallback] ${fallbackResponse}`;
            this.history.push({ role: "bot", message: fallbackResponse });
        } finally {
            this.isSending = false;
            this.setInputState(true);
        }
    }

    async getAiResponse(msg) {
        const response = await fetch("/api/chatbot", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: msg,
                history: this.history.slice(-10)
            })
        });

        const data = await response.json();
        if (!response.ok || data.status !== "success" || !data.response) {
            throw new Error(data.message || data.response || "AI request failed");
        }

        return data.response;
    }

    getLocalResponse(msg) {
        const lower = msg.toLowerCase();

        if ((lower.includes("family") || lower.includes("6")) && (lower.includes("car") || lower.includes("rent"))) {
            return this.qaDatabase["6 people"];
        }

        if ((lower.includes("budget") || lower.includes("cheap")) && (lower.includes("car") || lower.includes("rent"))) {
            return this.qaDatabase["cheap car"];
        }

        const keys = Object.keys(this.qaDatabase)
            .filter(key => key !== "default")
            .sort((first, second) => second.length - first.length);

        for (const key of keys) {
            const pattern = new RegExp(`(^|\\W)${this.escapeRegex(key)}(\\W|$)`, "i");
            if (pattern.test(lower)) {
                return this.qaDatabase[key];
            }
        }
        return this.qaDatabase.default;
    }

    escapeRegex(text) {
        return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    setInputState(enabled) {
        const input = document.getElementById("chatbot-input");
        const sendBtn = document.getElementById("chatbot-send-btn");
        input.disabled = !enabled;
        sendBtn.disabled = !enabled;
        sendBtn.textContent = enabled ? "Send" : "Wait";
        if (enabled) input.focus();
    }

    addMessage(sender, text) {
        const msgsDiv = document.getElementById("chatbot-messages");
        const msgEl = document.createElement("div");
        msgEl.style.cssText = `margin-bottom: 10px; padding: 10px; border-radius: 8px; max-width: 85%; word-wrap: break-word; white-space: pre-wrap; ${sender === "user" ? "background: #667eea; color: white; margin-left: auto;" : "background: #e8e8e8; color: #333;"}`;
        msgEl.textContent = text;
        msgsDiv.appendChild(msgEl);
        msgsDiv.scrollTop = msgsDiv.scrollHeight;
        return msgEl;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const bot = new RentalCarChatbot();
    bot.init();
});
