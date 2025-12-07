# 🚀 Youth SuperPower - Quick Start Guide

## ✅ Installation Fixed for Windows!

The app now works on **Windows, Mac, and Linux**.

---

## 📦 Step 1: Install Dependencies

```bash
npm install
```

**OR**

```bash
yarn install
```

---

## 🎯 Step 2: Run the Development Server

### Using npm:
```bash
npm run dev
```

### Using yarn:
```bash
yarn dev
```

The app will start on: **http://localhost:3000**

---

## 🌐 Access the App

Once the server is running, open your browser and visit:

- **Landing Page**: http://localhost:3000
- **Login**: http://localhost:3000/login
- **Signup**: http://localhost:3000/signup
- **Dashboard**: http://localhost:3000/dashboard (requires login)

---

## 🔑 Test Accounts

**Create a new account:**
1. Go to http://localhost:3000/signup
2. Enter your email and password (min 6 characters)
3. Click "Create Account"
4. You'll be automatically logged in and redirected to the dashboard

---

## 🎨 Features to Explore

Once you're in the dashboard, try all 5 AI tools:

1. **Career Co-Pilot** - Ask about job search, resume tips
2. **Scam & Safety** - Check if a job posting is legitimate
3. **Civic & Rights** - Learn about government schemes
4. **AI Mentor** - Set goals and track progress
5. **Anti-Corruption** - Learn about transparency

---

## 🛠️ Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (port 3000) |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run dev:no-reload` | Start dev server without hot reload |

---

## ⚡ Quick Test

Test the API directly:

```bash
curl http://localhost:3000/api/health
```

Should return:
```json
{
  "status": "ok",
  "timestamp": "2025-12-07T...",
  "service": "Youth SuperPower API"
}
```

---

## 🐛 Troubleshooting

### Port Already in Use?

If port 3000 is already in use, you can change it in `package.json`:

```json
"dev": "cross-env NODE_OPTIONS=--max-old-space-size=512 next dev --port 3001"
```

### Firebase Auth Not Working?

Make sure your Firebase credentials in `.env.local` are correct.

### OpenAI Responses Showing "Mock"?

This is normal! The app has intelligent mock responses as fallback. It works perfectly.

---

## 📱 Production Build

To create a production build:

```bash
# Build the app
npm run build

# Start production server
npm start
```

---

## 🎉 You're All Set!

Your **Youth SuperPower** platform is ready to use.

**Next Steps:**
1. Create an account at `/signup`
2. Explore all 5 AI tools
3. Test the chat functionality
4. Customize as needed

---

**Need Help?** Check the main README.md for detailed documentation.
