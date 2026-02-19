// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Interactive chatbot builder demo
const botNameInput = document.getElementById('botName');
const greetingInput = document.getElementById('greeting');
const botColorInput = document.getElementById('botColor');
const chatName = document.querySelector('.chat-name');
const botMessageContent = document.querySelector('.bot-message .message-content');
const chatHeader = document.querySelector('.chat-header');

// Update bot name in preview
if (botNameInput && chatName) {
    botNameInput.addEventListener('input', (e) => {
        chatName.textContent = e.target.value || 'Customer Support Bot';
    });
}

// Update greeting message in preview
if (greetingInput && botMessageContent) {
    greetingInput.addEventListener('input', (e) => {
        botMessageContent.textContent = e.target.value || 'Hello! How can I help you today?';
    });
}

// Update bot color in preview
if (botColorInput && chatHeader) {
    botColorInput.addEventListener('input', (e) => {
        const color = e.target.value;
        chatHeader.style.background = `linear-gradient(135deg, ${color}, ${adjustColor(color, -20)})`;
    });
}

// Helper function to adjust color brightness
function adjustColor(color, amount) {
    const num = parseInt(color.replace('#', ''), 16);
    const r = Math.max(0, Math.min(255, (num >> 16) + amount));
    const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amount));
    const b = Math.max(0, Math.min(255, (num & 0x0000FF) + amount));
    return '#' + (0x1000000 + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

// Handle quick response additions
const addResponseBtn = document.querySelector('.builder-sidebar .btn-outline');
const quickResponseList = document.querySelector('.quick-response-list');
const quickRepliesContainer = document.querySelector('.quick-replies');

if (addResponseBtn && quickResponseList && quickRepliesContainer) {
    addResponseBtn.addEventListener('click', () => {
        const newItem = document.createElement('div');
        newItem.className = 'quick-response-item';
        newItem.innerHTML = `
            <input type="text" placeholder="Response text">
            <button class="btn-icon">×</button>
        `;
        quickResponseList.appendChild(newItem);
        
        // Add event listener to the new input
        const newInput = newItem.querySelector('input');
        newInput.addEventListener('input', updateQuickReplies);
        
        // Add event listener to remove button
        const removeBtn = newItem.querySelector('.btn-icon');
        removeBtn.addEventListener('click', () => {
            newItem.remove();
            updateQuickReplies();
        });
    });
}

// Update quick replies in preview
function updateQuickReplies() {
    const inputs = document.querySelectorAll('.quick-response-item input');
    quickRepliesContainer.innerHTML = '';
    
    inputs.forEach(input => {
        if (input.value.trim()) {
            const button = document.createElement('button');
            button.className = 'quick-reply';
            button.textContent = input.value;
            quickRepliesContainer.appendChild(button);
        }
    });
}

// Add event listeners to existing quick response inputs
document.querySelectorAll('.quick-response-item input').forEach(input => {
    input.addEventListener('input', updateQuickReplies);
});

// Add event listeners to existing remove buttons
document.querySelectorAll('.quick-response-item .btn-icon').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.target.closest('.quick-response-item').remove();
        updateQuickReplies();
    });
});

// Handle chat input simulation
const chatInput = document.querySelector('.chat-input input');
const sendBtn = document.querySelector('.send-btn');
const chatMessages = document.querySelector('.chat-messages');

if (chatInput && sendBtn && chatMessages) {
    const sendMessage = () => {
        const message = chatInput.value.trim();
        if (message) {
            // Create user message
            const userMessage = document.createElement('div');
            userMessage.className = 'message user-message';
            userMessage.innerHTML = `
                <div class="message-content" style="background: linear-gradient(135deg, #667eea, #764ba2); color: white; margin-left: auto; text-align: right;">${message}</div>
            `;
            
            // Insert before quick replies
            const quickReplies = chatMessages.querySelector('.quick-replies');
            chatMessages.insertBefore(userMessage, quickReplies);
            
            // Clear input
            chatInput.value = '';
            
            // Simulate bot response after a delay
            setTimeout(() => {
                const botMessage = document.createElement('div');
                botMessage.className = 'message bot-message';
                botMessage.innerHTML = `
                    <div class="message-content">Thanks for your message! This is a demo response.</div>
                `;
                chatMessages.insertBefore(botMessage, quickReplies);
                
                // Scroll to bottom
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 1000);
        }
    };
    
    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
}

// Handle quick reply clicks
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('quick-reply')) {
        chatInput.value = e.target.textContent;
        chatInput.focus();
    }
});

// Contact form submission
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! We\'ll get back to you soon.');
        contactForm.reset();
    });
}

// ===== API INTEGRATION =====
const API_URL = 'http://localhost:3001/api';
let currentUserId = localStorage.getItem('userId');
let currentChatbotId = localStorage.getItem('chatbotId');

// API Helper Functions
async function apiCall(endpoint, method = 'GET', data = null) {
    try {
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json'
            }
        };
        
        if (data) {
            options.body = JSON.stringify(data);
        }
        
        const response = await fetch(`${API_URL}${endpoint}`, options);
        
        if (!response.ok) {
            const error = await response.json();
            console.error('API Error:', error);
            return { error: error.error || 'API Error' };
        }
        
        return await response.json();
    } catch (error) {
        console.error('Network Error:', error);
        return { error: error.message || 'Network Error' };
    }
}

// User Registration
async function registerUser(name, email, password) {
    return apiCall('/users/register', 'POST', { name, email, password });
}

// User Login
async function loginUser(email, password) {
    const result = await apiCall('/users/login', 'POST', { email, password });
    if (result.userId) {
        localStorage.setItem('userId', result.userId);
        localStorage.setItem('userName', result.user.name);
        currentUserId = result.userId;
    }
    return result;
}

// Logout
function logoutUser() {
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    localStorage.removeItem('chatbotId');
    currentUserId = null;
    currentChatbotId = null;
}

// Create Chatbot
async function createChatbot(name, greeting = '', color = '#667eea') {
    if (!currentUserId) {
        return { error: 'User not logged in' };
    }
    
    const result = await apiCall('/chatbots', 'POST', {
        userId: currentUserId,
        name,
        greeting: greeting || 'Hello! How can I help you?',
        color,
        responses: []
    });
    
    if (result.chatbot) {
        localStorage.setItem('chatbotId', result.chatbot._id);
        currentChatbotId = result.chatbot._id;
    }
    return result;
}

// Get All Chatbots for User
async function getUserChatbots() {
    if (!currentUserId) {
        return { error: 'User not logged in' };
    }
    return apiCall(`/users/${currentUserId}/chatbots`, 'GET');
}

// Get Single Chatbot
async function getChatbot(chatbotId) {
    return apiCall(`/chatbots/${chatbotId}`, 'GET');
}

// Update Chatbot
async function updateChatbot(chatbotId, updates) {
    return apiCall(`/chatbots/${chatbotId}`, 'PUT', updates);
}

// Delete Chatbot
async function deleteChatbot(chatbotId) {
    return apiCall(`/chatbots/${chatbotId}`, 'DELETE');
}

// Save bot button functionality - Enhanced for API
const saveBotBtn = document.querySelector('.builder-header .btn-primary');
if (saveBotBtn) {
    saveBotBtn.addEventListener('click', async () => {
        if (!botNameInput || !botNameInput.value.trim()) {
            alert('Please enter a bot name');
            return;
        }
        
        const botData = {
            name: botNameInput.value,
            greeting: greetingInput?.value || 'Hello! How can I help you?',
            color: botColorInput?.value || '#667eea'
        };
        
        let result;
        if (currentChatbotId) {
            // Update existing chatbot
            result = await updateChatbot(currentChatbotId, botData);
        } else {
            // Create new chatbot
            result = await createChatbot(botData.name, botData.greeting, botData.color);
        }
        
        if (result.error) {
            alert('Error: ' + result.error);
        } else {
            alert('Bot saved successfully!');
            console.log('Saved bot:', result);
        }
    });
}
