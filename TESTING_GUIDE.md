# 🧪 How to Test Your Server (Step-by-Step)

Your server is now running! Let's test it to make sure everything works.

## ✅ Step 1: Check the Terminal

Look at your terminal where you ran `npm run dev`. You should see:

```
=================================
🚀 Server is running!
📍 URL: http://localhost:3001
🌍 Environment: development
=================================
Available routes:
  - http://localhost:3001/
  - http://localhost:3001/api/info
  - http://localhost:3001/api/health
  - http://localhost:3001/api/test
=================================
```

If you see this, **your server is working!** 🎉

---

## ✅ Step 2: Test in Your Browser

Open your web browser (Chrome, Firefox, Edge, etc.) and test each route:

### Test 1: Homepage
**URL to visit:** `http://localhost:3001/`

**What you should see:**
- Your beautiful ChatBot Builder website
- The landing page with features, pricing, demo sections
- Everything should look normal

**✅ If it works:** You'll see your full website!

---

### Test 2: API Info
**URL to visit:** `http://localhost:3001/api/info`

**What you should see:**
```json
{
  "name": "ChatBot Builder",
  "version": "1.0.0",
  "author": "Your Name",
  "description": "A platform to build and deploy chatbots",
  "status": "Development"
}
```

**✅ If it works:** You'll see JSON data (looks like the text above)

---

### Test 3: Health Check
**URL to visit:** `http://localhost:3001/api/health`

**What you should see:**
```json
{
  "status": "OK",
  "message": "Server is running smoothly!",
  "timestamp": "2026-01-26T15:30:00.000Z",
  "uptime": 45.123
}
```

**✅ If it works:** You'll see JSON with status "OK"

---

### Test 4: Test Route
**URL to visit:** `http://localhost:3001/api/test`

**What you should see:**
```json
{
  "message": "Test route working!",
  "tip": "You can create more routes like this"
}
```

**✅ If it works:** You'll see the test message

---

### Test 5: 404 Error (Testing Error Handling)
**URL to visit:** `http://localhost:3001/api/something-that-doesnt-exist`

**What you should see:**
```json
{
  "error": "Route not found",
  "message": "Cannot GET /api/something-that-doesnt-exist",
  "availableRoutes": [
    "GET /",
    "GET /api/info",
    "GET /api/health",
    "GET /api/test"
  ]
}
```

**✅ If it works:** You'll see an error message (this is good! It means error handling works)

---

## ✅ Step 3: Check the Terminal Logs

Go back to your terminal. You should see logs like:

```
[2026-01-26T15:30:00.000Z] GET /
[2026-01-26T15:30:05.000Z] GET /api/info
[2026-01-26T15:30:10.000Z] GET /api/health
[2026-01-26T15:30:15.000Z] GET /api/test
[2026-01-26T15:30:20.000Z] GET /api/something-that-doesnt-exist
```

**This shows:** Every request is being logged! This is your custom middleware working!

---

## 🎯 Quick Checklist

Test each one and check it off:

- [ ] Homepage loads (`http://localhost:3001/`)
- [ ] API Info works (`http://localhost:3001/api/info`)
- [ ] Health check works (`http://localhost:3001/api/health`)
- [ ] Test route works (`http://localhost:3001/api/test`)
- [ ] 404 error shows (`http://localhost:3001/api/doesnotexist`)
- [ ] Terminal shows request logs

---

## 🐛 Troubleshooting

### Problem: "This site can't be reached"
**Cause:** Server isn't running

**Solution:**
1. Check your terminal - is the server running?
2. If not, run: `npm run dev`
3. Wait for the "Server is running!" message

---

### Problem: "Cannot GET /"
**Cause:** Route not found or server issue

**Solution:**
1. Make sure your `server.js` file is saved
2. Restart the server (Ctrl+C, then `npm run dev`)
3. Check for typos in your code

---

### Problem: Page shows old content
**Cause:** Browser cache

**Solution:**
1. Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
2. Or clear browser cache

---

## 🎉 Success!

If all 5 tests passed, **congratulations!** You've successfully:

✅ Built a professional Express server
✅ Set up middleware (CORS, JSON parsing, logging)
✅ Created multiple API routes
✅ Implemented error handling
✅ Served static files

---

## 📸 Take Screenshots!

Take screenshots of each working route and save them. This is proof of your progress!

---

## 🎯 What's Next?

You've completed **Phase 1: Server Setup & Basics**!

**Next up: Phase 2 - Database Integration**

In Phase 2, you'll learn:
- How to set up MongoDB (cloud database)
- How to connect your server to the database
- How to save and retrieve data
- Creating User and Chatbot models

**Ready to continue?** Let me know and we'll start Phase 2!

---

## 💡 Pro Tip

Keep your server running while you work. Nodemon will automatically restart it when you make changes to your code!

**Happy coding! 🚀**
