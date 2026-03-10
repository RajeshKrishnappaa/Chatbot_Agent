require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { OpenAI } = require('openai');

const app = express();
const PORT = 5000;

// Initialize OpenAI client (with error handling for missing API key)
let openai = null;
const initializeOpenAI = () => {
  if (!process.env.OPENAI_API_KEY) {
    console.warn('Warning: OPENAI_API_KEY environment variable is not set');
    return null;
  }
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
};

openai = initializeOpenAI();

// Middleware
app.use(cors());
app.use(express.json());

// POST endpoint for chat
app.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;

    // Validate input
    if (!message) {
      return res.status(400).json({ error: 'Message field is required' });
    }

    // Mock responses for testing without OpenAI
    const mockResponses = {
      'hello': 'Hi there! How can I help you today?',
      'how are you': 'I\'m doing great, thanks for asking! How about you?',
      'what is ai': 'AI (Artificial Intelligence) is the simulation of human intelligence by machines, especially computer systems.',
      'hello world': 'Hello World! Classic programming phrase. Are you a developer?',
      'tell me a joke': 'Why don\'t scientists trust atoms? Because they make up everything!',
      'what\'s your name': 'I\'m a chatbot created to help you! How can I assist?',
      'thanks': 'You\'re welcome! Is there anything else I can help with?',
    };

    // Check if message matches any mock response (case-insensitive)
    const messageLower = message.toLowerCase();
    let aiMessage = null;

    for (const [key, response] of Object.entries(mockResponses)) {
      if (messageLower.includes(key)) {
        aiMessage = response;
        break;
      }
    }

    // If no match, return a default response
    if (!aiMessage) {
      aiMessage = `You said: "${message}". I'm running in mock mode without OpenAI. Update your billing to use real AI responses!`;
    }

    res.json({
      success: true,
      message: aiMessage,
    });
  } catch (error) {
    console.error('Error:', error.message);
    console.error('Full error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'An error occurred while processing your request',
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
