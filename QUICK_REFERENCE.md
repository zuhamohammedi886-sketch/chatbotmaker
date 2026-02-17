# 🚀 Quick Reference Guide

## Common Commands

### NPM Commands
```bash
# Install a package
npm install package-name

# Install a dev dependency
npm install --save-dev package-name

# Start the server (as defined in package.json)
npm start

# Start with nodemon (auto-restart on changes)
npm run dev

# Check installed packages
npm list --depth=0
```

### Git Commands (for later)
```bash
# Initialize git repository
git init

# Check status
git status

# Add files to staging
git add .

# Commit changes
git commit -m "Your message"

# Push to GitHub
git push origin main
```

---

## Express.js Cheat Sheet

### Basic Setup
```javascript
const express = require('express');
const app = express();
const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### Middleware
```javascript
// Built-in middleware
app.use(express.json());                    // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies
app.use(express.static('public'));          // Serve static files

// Third-party middleware
const cors = require('cors');
app.use(cors());                            // Enable CORS

// Custom middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});
```

### Routes
```javascript
// GET request
app.get('/api/users', (req, res) => {
  res.json({ users: [] });
});

// POST request
app.post('/api/users', (req, res) => {
  const data = req.body;
  res.status(201).json({ message: 'Created' });
});

// PUT request (update)
app.put('/api/users/:id', (req, res) => {
  const { id } = req.params;
  res.json({ message: `Updated user ${id}` });
});

// DELETE request
app.delete('/api/users/:id', (req, res) => {
  const { id } = req.params;
  res.json({ message: `Deleted user ${id}` });
});
```

### Error Handling
```javascript
// 404 handler (must be after all routes)
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Global error handler (must be last)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});
```

---

## MongoDB/Mongoose Cheat Sheet

### Connection
```javascript
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB error:', err));
```

### Schema Definition
```javascript
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  age: {
    type: Number,
    min: 0,
    max: 120
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const User = mongoose.model('User', userSchema);
module.exports = User;
```

### CRUD Operations
```javascript
// CREATE
const user = new User({ name: 'John', email: 'john@example.com' });
await user.save();
// OR
const user = await User.create({ name: 'John', email: 'john@example.com' });

// READ
const allUsers = await User.find();                    // Get all
const oneUser = await User.findById(id);               // Get by ID
const filtered = await User.find({ age: { $gt: 18 }}); // Get with filter

// UPDATE
await User.findByIdAndUpdate(id, { name: 'Jane' });
// OR
const user = await User.findById(id);
user.name = 'Jane';
await user.save();

// DELETE
await User.findByIdAndDelete(id);
```

---

## JavaScript ES6+ Essentials

### Arrow Functions
```javascript
// Traditional function
function add(a, b) {
  return a + b;
}

// Arrow function
const add = (a, b) => a + b;

// With multiple lines
const add = (a, b) => {
  const result = a + b;
  return result;
};
```

### Async/Await
```javascript
// Promise-based
function getUser() {
  return fetch('/api/user')
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.error(err));
}

// Async/await (cleaner!)
async function getUser() {
  try {
    const res = await fetch('/api/user');
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error(err);
  }
}
```

### Destructuring
```javascript
// Object destructuring
const user = { name: 'John', age: 30, email: 'john@example.com' };
const { name, age } = user;

// Array destructuring
const colors = ['red', 'green', 'blue'];
const [first, second] = colors;

// In function parameters
function greet({ name, age }) {
  console.log(`Hello ${name}, you are ${age}`);
}
```

### Template Literals
```javascript
const name = 'John';
const age = 30;

// Old way
const message = 'Hello ' + name + ', you are ' + age + ' years old';

// Template literal
const message = `Hello ${name}, you are ${age} years old`;
```

### Spread Operator
```javascript
// Arrays
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5]; // [1, 2, 3, 4, 5]

// Objects
const user = { name: 'John', age: 30 };
const updatedUser = { ...user, age: 31 }; // { name: 'John', age: 31 }
```

---

## HTTP Status Codes

### Success (2xx)
- **200 OK** - Request succeeded
- **201 Created** - Resource created successfully
- **204 No Content** - Success but no content to return

### Client Errors (4xx)
- **400 Bad Request** - Invalid request data
- **401 Unauthorized** - Authentication required
- **403 Forbidden** - No permission
- **404 Not Found** - Resource doesn't exist
- **409 Conflict** - Conflict with current state (e.g., duplicate email)

### Server Errors (5xx)
- **500 Internal Server Error** - Something went wrong on server
- **503 Service Unavailable** - Server temporarily unavailable

---

## Testing APIs

### Using Browser
- Only works for GET requests
- Visit: `http://localhost:3001/api/endpoint`

### Using Postman
1. Download Postman (free)
2. Create new request
3. Select method (GET, POST, etc.)
4. Enter URL: `http://localhost:3001/api/endpoint`
5. For POST/PUT: Add JSON body in "Body" tab (select "raw" and "JSON")
6. Click "Send"

### Using cURL (Command Line)
```bash
# GET request
curl http://localhost:3001/api/users

# POST request with JSON
curl -X POST http://localhost:3001/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com"}'
```

---

## Environment Variables

### .env file
```
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
JWT_SECRET=your-secret-key-here
```

### Using in code
```javascript
require('dotenv').config();

const port = process.env.PORT || 3001;
const dbUri = process.env.MONGODB_URI;
```

### IMPORTANT
- Never commit `.env` to Git!
- Always add `.env` to `.gitignore`
- Create `.env.example` as a template (without actual values)

---

## Debugging Tips

### Console Logging
```javascript
console.log('Simple message');
console.log('Variable:', variable);
console.log({ variable }); // Shows variable name and value
console.error('Error:', error);
console.table(arrayOfObjects); // Nice table format
```

### Common Errors

**"Cannot find module"**
- Solution: Run `npm install` or install the specific package

**"Port already in use"**
- Solution: Kill the process using that port or use a different port

**"MongooseError: Operation buffering timed out"**
- Solution: Check MongoDB connection string and network access

**"Cannot read property of undefined"**
- Solution: Check if object exists before accessing properties
- Use optional chaining: `user?.name`

**"Unexpected token in JSON"**
- Solution: Check JSON syntax, ensure proper quotes and commas

---

## Best Practices

### Code Organization
- ✅ Separate routes into different files
- ✅ Keep models in separate files
- ✅ Use meaningful variable names
- ✅ Add comments for complex logic
- ✅ Use async/await instead of callbacks

### Security
- ✅ Never store passwords in plain text (use bcrypt)
- ✅ Use environment variables for secrets
- ✅ Validate and sanitize user input
- ✅ Use HTTPS in production
- ✅ Implement rate limiting

### Error Handling
- ✅ Always use try-catch with async/await
- ✅ Send appropriate status codes
- ✅ Log errors for debugging
- ✅ Don't expose sensitive error details to users

---

## Useful VS Code Extensions

- **ESLint** - Code quality and style
- **Prettier** - Code formatting
- **REST Client** - Test APIs without leaving VS Code
- **MongoDB for VS Code** - View and manage MongoDB
- **GitLens** - Enhanced Git capabilities
- **Path Intellisense** - Autocomplete file paths

---

## Resources

### Documentation
- [Express.js](https://expressjs.com/)
- [Mongoose](https://mongoosejs.com/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [Node.js](https://nodejs.org/en/docs/)

### Learning
- [freeCodeCamp](https://www.freecodecamp.org/)
- [JavaScript.info](https://javascript.info/)
- [The Odin Project](https://www.theodinproject.com/)

### YouTube Channels
- Traversy Media
- The Net Ninja
- Web Dev Simplified
- Fireship

---

**Keep this file open as a reference while coding!**
