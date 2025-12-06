---

# 📱 Twitter Wrapped – Complete Flow Explanation

## 🎯 Simple Overview

This project works like **Spotify Wrapped**, but for Twitter.
The user’s Twitter data is analyzed and displayed as a beautiful, story-style experience.

---

# 🔄 Complete Flow (Step by Step)

## **STEP 1: User arrives on the Landing Page**

📍 `app/page.tsx`

```
User → Landing Page (/)
       ↓
 Clicks "Generate My Wrapped"
       ↓
 Redirected to Twitter login (OAuth)
```

**What happens:**

* User visits the homepage
* Clicks the button
* Twitter OAuth login flow begins

---

## **STEP 2: Twitter Login (OAuth)**

📍 `app/api/auth/[...nextauth]/route.ts`

```
User → Twitter login page
       ↓
 Enters Twitter credentials
       ↓
 Twitter grants permission
       ↓
 User returns to callback URL
       ↓
 User saved in database
```

**What happens:**

* NextAuth handles the Twitter OAuth authentication
* Twitter returns an access token
* User record is stored in `users` table
* Twitter account details stored in `twitter_accounts` table

**Database Tables Used:**

* `users`
* `twitter_accounts`

---

## **STEP 3: User Clicks “Generate Wrapped”**

📍 `app/wrapped/page.tsx` → `app/api/wrapped/start/route.ts`

```
User → /wrapped page
       ↓
 Clicks “Generate New Wrapped”
       ↓
 POST /api/wrapped/start
       ↓
 New WrappedRun is created (status: PENDING)
       ↓
 Job is added to Redis queue
       ↓
 User is redirected to /wrapped/[id]/processing
```

**What happens:**

* API checks if user is authenticated
* Gets user’s connected Twitter account
* Creates a new `wrapped_runs` entry
* Adds a job into the Redis queue for background processing
* Redirects the user to the processing page

**Database:**
`wrapped_runs` entry example:

* `status: "PENDING"`
* `fromDate: 12 months ago`
* `toDate: today`

---

## **STEP 4: Background Worker Processes the Job**

📍 `workers/index.ts` → `lib/workers/analyze-twitter.ts`

```
Worker → Picks job from Redis
       ↓
 Updates status: PENDING → PROCESSING
       ↓
 Fetches tweets from Twitter API
       ↓
 Analyzes:
   - Total tweets
   - Likes / retweets
   - Monthly activity
   - Top tweets
   - Topic distribution
   - Personality tag
       ↓
 Saves results in wrapped_metrics
       ↓
 Updates status: PROCESSING → DONE
```

**Detailed actions:**

### **1. Fetch Tweets**

* Twitter API → last 12 months
* Pagination up to 3200 tweets

### **2. Metrics Calculation**

* Tweet count
* Likes received
* Retweets received
* Monthly graph
* Most active day
* Most active hour
* Topic detection
* Top tweets
* Personality classification

### **3. Save to Database**

Stored in `wrapped_metrics` table.

---

## **STEP 5: Processing Page (Auto Status Check)**

📍 `app/wrapped/[id]/processing/page.tsx`

```
User → Processing Page
       ↓
 Every 3 seconds:
 GET /api/wrapped/status?runId=...
       ↓
 Status cases:
   PENDING → "Reading your tweets..."
   PROCESSING → "Analyzing engagement..."
   DONE → Redirect to /wrapped/[id]
   FAILED → Show error
```

**What happens:**

* Page continuously polls the status
* Shows dynamic loading messages
* Once status becomes `DONE`, user is automatically redirected

---

## **STEP 6: Wrapped Story Display (8 Cards)**

📍 `app/wrapped/[id]/page.tsx`

```
User → Wrapped Page
       ↓
 GET /api/wrapped/[id]
       ↓
 Fetch metrics from DB
       ↓
 Display 8 story cards:
    1. Intro
    2. Activity chart
    3. Engagement stats
    4. Top tweet
    5. Topics pie chart
    6. Activity patterns
    7. Personality
    8. Share card
```

**What happens:**

* Fetches metrics, Twitter profile, run info
* Uses Framer Motion for animation
* Uses Recharts for graphs

**Card Breakdown:**

1. Intro → profile pic, name, summary
2. Activity → bar chart of monthly tweets
3. Engagement → likes + retweets
4. Top tweet → embed-like display
5. Topics → pie chart
6. Patterns → active day + hour
7. Personality → custom tag
8. Share → “Download Image” button

---

## **STEP 7: Share Image Download**

📍 `components/wrapped/share-card.tsx`

```
User → Share Card
       ↓
 Clicks "Download Image"
       ↓
 html-to-image converts hidden element
       ↓
 PNG downloaded (1080x1920)
```

**What happens:**

* A hidden HTML component is converted into an image
* The PNG is downloaded and ready for sharing on Instagram/Twitter

---

# 🗄️ Database Flow Summary

```
users (1) ──→ (many) twitter_accounts
                   ↓
               (many) wrapped_runs
                   ↓
               (1) wrapped_metrics
```

**Flow:**

* User logs in → saved
* Twitter account saved → connected
* User generates wrapped → run created
* Worker completes run → metrics saved

---

# 🔧 Technical Components

### **Frontend**

* Next.js App Router
* React
* Framer Motion
* Recharts
* Tailwind CSS

### **Backend**

* Next.js API routes
* NextAuth.js
* Prisma (ORM)
* BullMQ (Queue)
* Redis (Backend job storage)

### **Worker**

* Separate Node process
* Fetch tweets
* Run analysis
* Save metrics

---

# 📊 Data Flow (Diagram)

```
User → Generate Wrapped
 ↓
API → Create Run
 ↓
DB → Save Run (PENDING)
 ↓
Queue → Add job
 ↓
Worker → Process job
 ↓
Twitter API → Fetch tweets
 ↓
Worker → Analyze + Save metrics
 ↓
DB → Update status to DONE
 ↓
Frontend → Poll + Display Wrapped
```

---

# 🚀 Quick Summary

```
Login → Start Wrapped → Queue → Worker → Metrics → Wrapped Story → Download Image
```

---

# 💡 Key Notes

* Worker must run separately
* Redis is required for jobs
* Twitter API is required for fetching tweets
* Prisma handles all database operations

---