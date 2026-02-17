const cors = require('cors');
const path = require('path');
require('dotenv').config();
const connectDB = require('./config/database');
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3001;

const User = require('./models/User');
const Chatbot = require('./models/Chatbot');

connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Health check
app.get("/", (req, res) => {
    res.json({ status: "Backend is running!", timestamp: new Date().toISOString() });
});

// Info endpoint
app.get('/api/info', (req, res) => {
    res.json({
        name: 'ChatBot Builder',
        version: '1.0.0',
        status: 'running'
    });
});

// User Registration
app.post('/api/users/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        
        if (!name || !email || !password) {
            return res.status(400).json({ error: 'Name, email, and password are required' });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'Email already registered' });
        }

        const user = new User({ name, email, password });
        await user.save();
        
        res.status(201).json({ 
            message: 'User registered successfully',
            userId: user._id,
            user: { name: user.name, email: user.email }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// User Login
app.post('/api/users/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const user = await User.findOne({ email }).populate('chatbots');
        if (!user || user.password !== password) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        res.json({ 
            message: 'Login successful',
            userId: user._id,
            user: { name: user.name, email: user.email },
            chatbots: user.chatbots
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all chatbots for a user
app.get('/api/users/:userId/chatbots', async (req, res) => {
    try {
        const user = await User.findById(req.params.userId).populate('chatbots');
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json({ chatbots: user.chatbots });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create a new chatbot
app.post('/api/chatbots', async (req, res) => {
    try {
        const { userId, name, greeting, color, responses } = req.body;
        
        if (!userId || !name) {
            return res.status(400).json({ error: 'userId and name are required' });
        }

        const chatbot = new Chatbot({
            userId,
            name,
            greeting: greeting || 'Hello! How can I help you?',
            color: color || '#667eea',
            responses: responses || []
        });

        await chatbot.save();

        // Add chatbot to user's chatbots array
        await User.findByIdAndUpdate(userId, { $push: { chatbots: chatbot._id } });

        res.status(201).json({ 
            message: 'Chatbot created successfully',
            chatbot
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get a specific chatbot
app.get('/api/chatbots/:chatbotId', async (req, res) => {
    try {
        const chatbot = await Chatbot.findById(req.params.chatbotId);
        if (!chatbot) {
            return res.status(404).json({ error: 'Chatbot not found' });
        }
        res.json({ chatbot });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update a chatbot
app.put('/api/chatbots/:chatbotId', async (req, res) => {
    try {
        const { name, greeting, color, responses } = req.body;
        
        const chatbot = await Chatbot.findByIdAndUpdate(
            req.params.chatbotId,
            {
                name,
                greeting,
                color,
                responses,
                updatedAt: new Date()
            },
            { new: true }
        );

        if (!chatbot) {
            return res.status(404).json({ error: 'Chatbot not found' });
        }

        res.json({ message: 'Chatbot updated successfully', chatbot });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete a chatbot
app.delete('/api/chatbots/:chatbotId', async (req, res) => {
    try {
        const chatbot = await Chatbot.findByIdAndDelete(req.params.chatbotId);
        
        if (!chatbot) {
            return res.status(404).json({ error: 'Chatbot not found' });
        }

        // Remove chatbot from user's chatbots array
        await User.findByIdAndUpdate(chatbot.userId, { $pull: { chatbots: chatbot._id } });

        res.json({ message: 'Chatbot deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Your server is running on localhost:${PORT}`);
});