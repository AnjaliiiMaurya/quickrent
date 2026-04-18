// Chatbot Routes - Backend API for AI Chatbot
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = process.env.GEMINI_API_KEY
    ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
    : null;
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

// System prompt for the chatbot
const SYSTEM_PROMPT = `You are a helpful AI assistant for a Rental Car Management System. Your role is to:
1. Help customers with car rental queries
2. Provide information about different car types, models, and pricing
3. Answer questions about the booking process
4. Recommend cars based on customer requirements (number of people, budget, type of trip)
5. Provide information about payment methods and policies
6. Be friendly, professional, and concise in your responses
7. Keep responses under 90 words unless asked for more details
8. Always finish your answer with a complete sentence

When recommending cars, consider:
- Economy cars for budget-conscious travelers
- SUVs for family trips or off-road adventures
- Luxury cars for special occasions
- Vans for group travels
- MPVs like Ertiga, Innova, Carens, and Marazzo for 6-7 people or extra luggage

If the user asks about booking, guide them to the booking page.
If they ask about account issues, suggest contacting support.`;

// Chatbot API endpoint
async function handleChatbotRequest(req, res) {
    try {
        const { message, history } = req.body;

        if (!message || message.trim().length === 0) {
            return res.status(400).json({ message: "Message is required" });
        }

        if (!genAI) {
            return res.status(503).json({
                response: "AI chatbot is not configured. Using local fallback.",
                status: "fallback"
            });
        }

        // Initialize the model
        const model = genAI.getGenerativeModel({ model: GEMINI_MODEL });

        // Build conversation history for context.
        let conversationHistory = [];
        if (history && Array.isArray(history)) {
            history.slice(-10, -1).forEach(msg => { // Keep recent previous messages for context
                conversationHistory.push({
                    role: msg.role === 'user' ? 'user' : 'model',
                    parts: [{ text: msg.message }]
                });
            });
        }

        while (conversationHistory.length > 0 && conversationHistory[0].role !== 'user') {
            conversationHistory.shift();
        }

        // Start chat session
        const chat = model.startChat({
            history: conversationHistory,
            generationConfig: {
                maxOutputTokens: 1024,
                temperature: 0.6,
            }
        });

        // Send message to Gemini AI
        const result = await chat.sendMessage(SYSTEM_PROMPT + "\n\nUser: " + message.trim());
        const response = result.response;
        const responseText = response.text();

        res.json({
            response: responseText,
            status: "success"
        });

    } catch (error) {
        console.error("Chatbot API error:", error);
        res.status(500).json({
            response: "I apologize, but I encountered an error processing your request. Please try again.",
            status: "error",
            message: process.env.NODE_ENV === "development" ? error.message : "AI request failed"
        });
    }
}

module.exports = { handleChatbotRequest };
