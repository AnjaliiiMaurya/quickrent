// Chatbot Routes - Backend API for AI Chatbot
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// System prompt for the chatbot
const SYSTEM_PROMPT = `You are a helpful AI assistant for a Rental Car Management System. Your role is to:
1. Help customers with car rental queries
2. Provide information about different car types, models, and pricing
3. Answer questions about the booking process
4. Recommend cars based on customer requirements (number of people, budget, type of trip)
5. Provide information about payment methods and policies
6. Be friendly, professional, and concise in your responses
7. Keep responses under 150 words unless asked for more details

When recommending cars, consider:
- Economy cars for budget-conscious travelers
- SUVs for family trips or off-road adventures
- Luxury cars for special occasions
- Vans for group travels

If the user asks about booking, guide them to the booking page.
If they ask about account issues, suggest contacting support.`;

// Chatbot API endpoint
async function handleChatbotRequest(req, res) {
    try {
        const { message, history } = req.body;

        if (!message || message.trim().length === 0) {
            return res.status(400).json({ message: "Message is required" });
        }

        // Initialize the model
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        // Build conversation history for context
        let conversationHistory = [];
        if (history && Array.isArray(history)) {
            history.slice(-10).forEach(msg => { // Keep last 10 messages for context
                conversationHistory.push({
                    role: msg.role === 'user' ? 'user' : 'model',
                    parts: [{ text: msg.message }]
                });
            });
        }

        // Add current message
        conversationHistory.push({
            role: 'user',
            parts: [{ text: message }]
        });

        // Start chat session
        const chat = model.startChat({
            history: conversationHistory,
            generationConfig: {
                maxOutputTokens: 256,
                temperature: 0.7,
            }
        });

        // Send message to Gemini AI
        const result = await chat.sendMessage(SYSTEM_PROMPT + "\n\nUser: " + message);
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
            status: "error"
        });
    }
}

module.exports = { handleChatbotRequest };
