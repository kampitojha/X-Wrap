# 🗄️ Database URL Setup - Simple Guide

## 🚀 Quick Setup (3 Options)

### **Option 1: Supabase (Recommended - FREE) ⭐**

1. **Go to:** https://supabase.com
2. **Sign up** (free account)
3. **Create new project:**
   - Project name: `twitter-wrapped`
   - Database password: (save this!)
   - Region: Choose nearest
4. **Get connection string:**
   - Go to: **Settings** → **Database**
   - Copy **Connection String** (URI)
   - Format: `postgresql://postgres:[PASSWORD]@db.xxx.supabase.co:5432/postgres`
5. **Paste in `.env`:**
   ```env
   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@db.xxx.supabase.co:5432/postgres"
   ```

**Done!** ✅

---

### **Option 2: Local PostgreSQL**

1. **Install PostgreSQL:**
   - Windows: Download from https://www.postgresql.org/download/windows/
   - Or use: `choco install postgresql` (if you have Chocolatey)

2. **Create database:**
   ```bash
   # Open PostgreSQL command line
   psql -U postgres
   
   # Create database
   CREATE DATABASE twitter_wrapped;
   
   # Exit
   \q
   ```

3. **Add to `.env`:**
   ```env
   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/twitter_wrapped?schema=public"
   ```
   - Replace `YOUR_PASSWORD` with your PostgreSQL password
   - Default username: `postgres`

---

### **Option 3: Neon (Free PostgreSQL)**

1. **Go to:** https://neon.tech
2. **Sign up** (free)
3. **Create project**
4. **Copy connection string** from dashboard
5. **Paste in `.env`**

---

## 📝 After Setting DATABASE_URL

1. **Run migrations:**
   ```bash
   npx prisma db push
   ```

2. **Verify:**
   ```bash
   npx prisma studio
   ```
   (Opens database viewer in browser)

---

## 🔑 Other Required Variables

### **NEXTAUTH_SECRET:**
```bash
# Generate secret
openssl rand -base64 32
```
Copy output to `.env`:
```env
NEXTAUTH_SECRET="paste-generated-secret-here"
```

### **TWITTER_CLIENT_ID & SECRET:**
1. Go to: https://developer.twitter.com
2. Create app
3. Get Client ID & Secret
4. Add to `.env`

### **REDIS_URL (Optional for now):**
- Use Upstash (free): https://upstash.com
- Or local Redis

---

## ✅ Quick Checklist

- [ ] `.env` file created
- [ ] `DATABASE_URL` set (Supabase/Neon recommended)
- [ ] `NEXTAUTH_SECRET` generated
- [ ] `NEXTAUTH_URL` set to `http://localhost:3000`
- [ ] Run `npx prisma db push`

**That's it!** 🎉

