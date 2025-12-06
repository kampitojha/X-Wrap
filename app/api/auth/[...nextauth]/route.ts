import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import Twitter from "next-auth/providers/twitter";
import { prisma } from "@/lib/db";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    Twitter({
      clientId: process.env.TWITTER_CLIENT_ID || "",
      clientSecret: process.env.TWITTER_CLIENT_SECRET || "",
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async session({ session, token, user }: any) {
      // In NextAuth v5 with PrismaAdapter, user is available
      if (session.user && user) {
        session.user.id = user.id;
      } else if (session.user && token?.sub) {
        // Fallback to token if user not available
        session.user.id = token.sub as string;
      }
      return session;
    },
    async signIn({ user, account, profile }: any) {
      if (account?.provider === "twitter" && account?.access_token) {
        // Save or update Twitter account info
        await prisma.twitterAccount.upsert({
          where: { twitterUserId: account.providerAccountId },
          update: {
            accessToken: account.access_token,
            refreshToken: account.refresh_token || null,
            handle: profile?.screen_name || profile?.data?.username || "",
            name: profile?.name || profile?.data?.name || null,
            avatarUrl: profile?.profile_image_url_https || profile?.data?.profile_image_url || null,
            followersCount: profile?.followers_count || profile?.data?.public_metrics?.followers_count || 0,
          },
          create: {
            userId: user.id,
            twitterUserId: account.providerAccountId,
            accessToken: account.access_token,
            refreshToken: account.refresh_token || null,
            handle: profile?.screen_name || profile?.data?.username || "",
            name: profile?.name || profile?.data?.name || null,
            avatarUrl: profile?.profile_image_url_https || profile?.data?.profile_image_url || null,
            followersCount: profile?.followers_count || profile?.data?.public_metrics?.followers_count || 0,
          },
        });
      }
      return true;
    },
  },
});

export const { GET, POST } = handlers;

