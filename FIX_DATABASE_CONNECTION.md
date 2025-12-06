# 🔧 Database Connection Error Fix

## ❌ Error:
```
P1001: Can't reach database server at db.ocjsjgpdrgswyyxivwlc.supabase.co:5432
```

## 🔍 Possible Issues:

### 1. **Password me Special Characters** (Most Common)
Agar password me `@`, `#`, `%` jaise characters hain, to unhe **URL encode** karna padta hai.

### 2. **Password Galat Hai**
Supabase ka actual password use nahi ho raha.

### 3. **Network/Firewall Issue**
Database server reachable nahi hai.

---

## ✅ Solutions:

### **Solution 1: Supabase se Direct Connection String Copy Karo** (Recommended ⭐)

1. **Supabase Dashboard** me jao: https://supabase.com
2. **Settings** → **Database** pe click karo
3. **"Connection string"** section me jao
4. **"URI"** tab select karo
5. **Copy** button se connection string copy karo
6. `.env` file me directly paste karo

**Ye sabse best method hai** kyunki Supabase automatically sahi format me deta hai.

---

### **Solution 2: Password me Special Characters ko URL Encode Karo**

Agar password me `@` hai (jaise `TwitterWrapped@@1`), to:

- `@` → `%40`
- `#` → `%23`
- `%` → `%25`
- `&` → `%26`

**Example:**
```
Original password: TwitterWrapped@@1
Encoded password: TwitterWrapped%40%401

DATABASE_URL="postgresql://postgres:TwitterWrapped%40%401@db.ocjsjgpdrgswyyxivwlc.supabase.co:5432/postgres"
```

---

### **Solution 3: Password Reset Karo (Simple Password Use Karo)**

1. Supabase Dashboard → **Settings** → **Database**
2. **"Reset database password"** button pe click karo
3. Naya **simple password** set karo (without special characters)
   - Example: `TwitterWrapped123` ya `MyPassword2024`
4. Naye password ko `.env` file me use karo

---

### **Solution 4: Connection Pooling Use Karo**

Supabase me **Connection Pooling** option bhi hota hai jo zyada reliable hai:

1. Supabase Dashboard → **Settings** → **Database**
2. **"Connection pooling"** section me jao
3. **"Session mode"** ya **"Transaction mode"** select karo
4. Connection string copy karo (port `6543` hoga)
5. `.env` file me paste karo

**Format:**
```
postgresql://postgres.[ref]:[PASSWORD]@aws-0-[region].pooler.supabase.com:6543/postgres
```

---

## 🎯 Quick Fix Steps:

1. **Supabase Dashboard** kholo
2. **Settings** → **Database** pe jao
3. **Connection string (URI)** copy karo
4. `.env` file me `DATABASE_URL` update karo
5. Phir run karo: `npx prisma db push`

---

## ✅ Test Connection:

Connection string sahi hai ya nahi check karne ke liye:

```bash
npx prisma db push
```

Agar success ho, to tables create ho jayenge! 🎉

