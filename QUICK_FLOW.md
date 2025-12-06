# 🚀 Twitter Wrapped - Quick Flow Reference

## 📱 User Journey (Simple)

```
┌─────────────────────────────────────────────────────────────┐
│                   1. LANDING PAGE                            │
│              "Generate My Wrapped" Button                     │
└───────────────────────┬───────────────────────────────────────┘
                        │
                        ↓
┌─────────────────────────────────────────────────────────────┐
│                   2. TWITTER LOGIN                           │
│              OAuth → Access Token → Save DB                  │
└───────────────────────┬───────────────────────────────────────┘
                        │
                        ↓
┌─────────────────────────────────────────────────────────────┐
│             3. GENERATE WRAPPED                               │
│    API Call → Create Job → Add to Queue → Redirect          │
└───────────────────────┬───────────────────────────────────────┘
                        │
                        ↓
┌─────────────────────────────────────────────────────────────┐
│             4. PROCESSING PAGE                                │
│    Loading... → Poll Status → Wait for DONE                  │
└───────────────────────┬───────────────────────────────────────┘
                        │
                        ↓
┌─────────────────────────────────────────────────────────────┐
│             5. WRAPPED STORY (8 CARDS)                        │
│    Intro → Activity → Engagement → Top Tweet → Topics →     │
│    Patterns → Personality → Share                            │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Backend Flow (Technical)

```
┌──────────┐
│  USER    │
└────┬─────┘
     │
     │ POST /api/wrapped/start
     ↓
┌─────────────────┐
│  API Route      │
│  - Check Auth   │
│  - Get Twitter  │
│  - Create Run   │
└────┬────────────┘
     │
     │ Add Job to Queue
     ↓
┌─────────────────┐
│  REDIS QUEUE    │
│  (BullMQ)       │
└────┬────────────┘
     │
     │ Worker picks job
     ↓
┌─────────────────┐
│  WORKER         │
│  - Fetch Tweets │
│  - Analyze      │
│  - Calculate    │
└────┬────────────┘
     │
     │ Save Metrics
     ↓
┌─────────────────┐
│  DATABASE       │
│  (PostgreSQL)   │
└─────────────────┘
```

---

## 📊 Data Flow

### **Step 1: User Login**
```
User → Twitter OAuth → Access Token → Save to DB
```
**Files:**
- `app/api/auth/[...nextauth]/route.ts`
- Tables: `users`, `twitter_accounts`

### **Step 2: Create Wrapped**
```
User Click → API Call → Create WrappedRun → Add Job
```
**Files:**
- `app/api/wrapped/start/route.ts`
- Table: `wrapped_runs` (status: PENDING)

### **Step 3: Worker Processing**
```
Worker → Fetch Tweets → Analyze → Calculate Metrics → Save
```
**Files:**
- `workers/index.ts`
- `lib/workers/analyze-twitter.ts`
- Table: `wrapped_metrics` (status: DONE)

### **Step 4: Display**
```
User → Fetch Data → Display 8 Cards → Share
```
**Files:**
- `app/wrapped/[id]/page.tsx`
- `components/wrapped/share-card.tsx`

---

## 🗂️ File Structure (Flow-wise)

### **Frontend Flow:**
```
app/page.tsx                    → Landing page
app/api/auth/signin/page.tsx    → Twitter login redirect
app/wrapped/page.tsx            → Wrapped list
app/wrapped/[id]/processing/    → Processing page
app/wrapped/[id]/page.tsx        → Wrapped story (8 cards)
```

### **Backend Flow:**
```
app/api/auth/[...nextauth]/route.ts  → OAuth handler
app/api/wrapped/start/route.ts       → Create job
app/api/wrapped/status/route.ts     → Check status
app/api/wrapped/[id]/route.ts        → Get wrapped data
```

### **Worker Flow:**
```
workers/index.ts                    → Worker entry
lib/workers/analyze-twitter.ts      → Analysis logic
lib/queue.ts                        → Queue setup
lib/redis.ts                        → Redis connection
```

### **Database:**
```
prisma/schema.prisma                → All models
lib/db.ts                           → Prisma client
```

---

## ⚡ Quick Reference

### **What Happens When:**

| User Action | What Happens | Files Involved |
|------------|--------------|----------------|
| Click "Generate" | OAuth flow starts | `app/api/auth/[...nextauth]/route.ts` |
| Login Success | Account saved to DB | `users`, `twitter_accounts` tables |
| Click "Start Analysis" | Job created in queue | `app/api/wrapped/start/route.ts` |
| Job Processing | Worker fetches tweets | `lib/workers/analyze-twitter.ts` |
| Analysis Done | Metrics saved | `wrapped_metrics` table |
| View Wrapped | 8 cards displayed | `app/wrapped/[id]/page.tsx` |
| Download Image | PNG generated | `components/wrapped/share-card.tsx` |

---

## 🎯 Key Concepts

### **1. Job Queue (Redis + BullMQ)**
- Jobs background me process hote hain
- User wait nahi karta
- Multiple jobs parallel process ho sakte hain

### **2. Status Polling**
- Frontend har 3 seconds me status check karta hai
- Jab `DONE` ho jata hai, redirect ho jata hai

### **3. Database Models**
- `users` - User accounts
- `twitter_accounts` - Twitter connection
- `wrapped_runs` - Analysis jobs
- `wrapped_metrics` - Calculated results

### **4. Worker Process**
- Separate Node.js process
- Redis se jobs uthata hai
- Twitter API se data fetch karta hai
- Analysis karke database me save karta hai

---

## 🔍 Debugging Flow

Agar kuch issue ho, yeh check karo:

1. **Login nahi ho raha?**
   - Check: `TWITTER_CLIENT_ID`, `TWITTER_CLIENT_SECRET`
   - Check: Callback URL Twitter app me set hai?

2. **Job create nahi ho rahi?**
   - Check: Redis running hai?
   - Check: `REDIS_URL` correct hai?

3. **Worker process nahi kar raha?**
   - Check: Worker process running hai?
   - Check: Twitter API access token valid hai?

4. **Metrics save nahi ho rahe?**
   - Check: Database connection
   - Check: Prisma schema synced

---

## 📝 Summary

**Simple Flow:**
1. User login → Twitter OAuth
2. Generate wrapped → Job create
3. Worker process → Tweets fetch + Analyze
4. Save metrics → Database
5. Display → 8 story cards
6. Share → Download image

**Time:**
- Login: 5 sec
- Job create: 1 sec  
- Analysis: 30-60 sec
- Display: Instant

Yeh hai complete flow! 🎉

