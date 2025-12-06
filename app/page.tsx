import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, TrendingUp, BarChart3, Share2 } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl font-display font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Your Twitter Wrapped 2025
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Relive your year on Twitter. See your top tweets, engagement stats, and discover your
              Twitter personality.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              asChild
              size="lg"
              className="text-lg px-8 py-6 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
            >
              <Link href="/api/auth/signin">Generate My Wrapped</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 border-2"
            >
              <Link href="#how-it-works">How It Works</Link>
            </Button>
          </div>

          {/* Trust Section */}
          <p className="text-sm text-muted-foreground pt-4">
            🔒 We only read your public data. No spam, no DMs, no posting on your behalf.
          </p>
        </div>
      </main>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-display font-bold text-center mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="glass p-6 space-y-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold">1. Connect Your Twitter</h3>
              <p className="text-muted-foreground">
                Sign in with your Twitter account. We&apos;ll securely access your public tweets
                and engagement data.
              </p>
            </Card>

            <Card className="glass p-6 space-y-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-cyan-600 flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold">2. We Analyze</h3>
              <p className="text-muted-foreground">
                Our system crunches your tweets, likes, retweets, and engagement patterns to create
                your personalized wrapped.
              </p>
            </Card>

            <Card className="glass p-6 space-y-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-pink-600 flex items-center justify-center">
                <Share2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold">3. Share & Enjoy</h3>
              <p className="text-muted-foreground">
                View your beautiful wrapped story, download shareable images, and show off your
                Twitter year!
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

