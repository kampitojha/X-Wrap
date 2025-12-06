# Twitter Wrapped 2025 🎉

A premium Twitter Wrapped application inspired by Spotify Wrapped. Analyze your Twitter activity, engagement, and discover your Twitter personality.

## Features

- 🎨 **Premium UI** - Beautiful glassmorphism design with smooth animations
- 📊 **Comprehensive Analytics** - Tweets, likes, retweets, engagement metrics
- 🎭 **Personality Detection** - Discover your Twitter personality type
- 📈 **Visual Charts** - Monthly activity, topic distribution, engagement trends
- 📱 **Shareable Cards** - Download and share your wrapped on social media
- ⚡ **Real-time Processing** - Background job queue for analysis

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **UI Components**: Shadcn UI, Framer Motion, Recharts
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL (Prisma ORM)
- **Queue**: BullMQ with Redis
- **Auth**: NextAuth.js
- **Twitter API**: Twitter API v2

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Redis instance (or Upstash)
- Twitter Developer Account with API access

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd twitter-wrapped
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Fill in your environment variables:
- `DATABASE_URL` - PostgreSQL connection string
- `NEXTAUTH_SECRET` - Generate with `openssl rand -base64 32`
- `NEXTAUTH_URL` - Your app URL (http://localhost:3000 for dev)
- `TWITTER_CLIENT_ID` - From Twitter Developer Portal
- `TWITTER_CLIENT_SECRET` - From Twitter Developer Portal
- `REDIS_URL` - Redis connection string

4. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

5. Run the development server:
```bash
npm run dev
```

6. (Optional) Run the worker in a separate terminal:
```bash
npx tsx workers/index.ts
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── api/              # API routes
│   ├── wrapped/          # Wrapped pages
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Landing page
│   └── globals.css        # Global styles
├── components/
│   ├── ui/               # Shadcn UI components
│   └── layout/            # Layout components
├── lib/
│   ├── db.ts             # Prisma client
│   ├── queue.ts          # BullMQ setup
│   ├── redis.ts          # Redis client
│   └── workers/          # Background workers
├── prisma/
│   └── schema.prisma     # Database schema
└── workers/
    └── index.ts          # Worker entry point
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

### Worker Deployment

For the background worker, deploy separately to:
- Railway
- Fly.io
- Render
- Or any Node.js hosting

Run: `npx tsx workers/index.ts`

## Twitter API Setup

1. Go to [Twitter Developer Portal](https://developer.twitter.com/)
2. Create a new app
3. Enable OAuth 2.0
4. Set callback URL: `http://localhost:3000/api/auth/callback/twitter`
5. Get Client ID and Secret
6. For production, update callback URL in Twitter app settings

## License

MIT

## Contributing

Contributions welcome! Please open an issue or PR.

