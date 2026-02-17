# 🚀 Deployment Guide - Bellcorp Event Management

## Local Development (Working ✅)

Your local setup is working perfectly! Run these in separate terminals:

```bash
# Terminal 1: Start Backend (runs on localhost:5000)
cd server
npm install
node server.js

# Terminal 2: Start Frontend (runs on localhost:3001)
cd client
npm install
npm run dev
```

---

## 🌐 Production Deployment to Vercel

### Issue You're Facing
Getting **404: NOT_FOUND** on Vercel means:
1. ❌ Frontend is not properly configured for Vercel
2. ❌ Backend is NOT deployed (only running locally)
3. ❌ Environment variables not set for production API URL

### Step 1: Deploy Backend to Vercel

**Option A: Deploy Backend to Vercel (Recommended)**

1. Create a `vercel.json` in the server folder:
```json
{
  "version": 2,
  "builds": [
    { "src": "server.js", "use": "@vercel/node" }
  ],
  "routes": [
    { "src": "/(.*)", "dest": "server.js" }
  ],
  "env": {
    "JWT_SECRET": "@jwt-secret"
  }
}
```

2. Push to GitHub and connect to Vercel
3. Update environment variable `VITE_API_BASE` in frontend project

**Option B: Use Heroku or Railway**
- Deploy backend to Heroku/Railway
- Get the backend URL (e.g., `https://bellcorp-api.herokuapp.com`)

---

### Step 2: Configure Frontend for Vercel

1. **Set Environment Variable in Vercel Dashboard:**
   - Go to Vercel Dashboard → Settings → Environment Variables
   - Add: `VITE_API_BASE` = `https://your-backend-url.com/api`

2. **Frontend should already be configured** with:
   - `vercel.json` for build settings
   - `.env.local` for local development
   - `.env.example` showing available variables

---

### Step 3: Redeploy Frontend

```bash
# In client folder
git push  # This triggers Vercel redeploy
# Or manually redeploy from Vercel Dashboard
```

---

## 📋 Quick Checklist

- [ ] Backend is deployed (Vercel, Heroku, Railway, etc.)
- [ ] Backend URL is working and accessible
- [ ] `VITE_API_BASE` environment variable is set in Vercel Dashboard
- [ ] Client `vercel.json` is in place
- [ ] Frontend is built with Vite (`npm run build`)
- [ ] Test API calls work from browser console

---

## 🔍 Testing

### Test Local Setup
```bash
# Both servers running
curl http://localhost:5000/api/events
# Should return array of events
```

### Test Production Setup
```bash
# In browser console on Vercel site
fetch('https://your-backend-url.com/api/events')
  .then(r => r.json())
  .then(d => console.log(d))
```

---

## ⚠️ Common Mistakes to Avoid

1. **Forgetting to deploy backend** - Frontend without backend = 404 errors
2. **Wrong API URL** - Check VITE_API_BASE matches your actual backend URL
3. **CORS issues** - Backend must have CORS enabled for Vercel domain
4. **Not rebuilding** - Run `npm run build` before deploying changes

---

## 💡 For Now: Keep Using Local

Your local setup works perfectly. Use it for development until backend is deployed to production!
