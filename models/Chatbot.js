const mongoose = require('mongoose');

const chatbotSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    greeting: {
        type: String,
        default: 'Hello! How can I help you?'
    },
    color: {
        type: String,
        default: '#667eea'
    },
    responses: [{
        question: String,
        answer: String
    }],
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Chatbot', chatbotSchema);
