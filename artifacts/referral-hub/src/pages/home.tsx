import { Link } from "wouter";
import { useGetStats } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Zap, Tag, ArrowRight, Star, Lock } from "lucide-react";

export function Home() {
  const { data: stats } = useGetStats();

  return (
    <div className="min-h-[100dvh] bg-background">
      {/* Nav */}
      <header className="border-b bg-white/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 font-bold text-xl text-primary">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white text-sm font-bold">R</div>
            Referral Hub
          </div>
          <div className="flex items-center gap-3">
            <Link href="/sign-in">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link href="/sign-up">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
          The community referral marketplace
        </Badge>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-foreground mb-6 leading-tight">
          Share codes. Save money.<br />
          <span className="text-primary">Everyone wins.</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          Post your referral and affiliate codes for others to claim. Set limits, track usage, and grow your community — all in one place.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link href="/sign-up">
            <Button size="lg" className="gap-2 font-semibold px-8">
              Start for Free <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="/sign-in">
            <Button variant="outline" size="lg">Browse Codes</Button>
          </Link>
        </div>

        {stats && (
          <div className="mt-16 flex items-center justify-center gap-12 text-center">
            <div>
              <div className="text-3xl font-bold text-foreground">{stats.totalCodes.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Active Codes</div>
            </div>
            <div className="w-px h-10 bg-border" />
            <div>
              <div className="text-3xl font-bold text-foreground">{stats.totalClaims.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Total Claims</div>
            </div>
            <div className="w-px h-10 bg-border" />
            <div>
              <div className="text-3xl font-bold text-foreground">{stats.topCategories.length}+</div>
              <div className="text-sm text-muted-foreground">Categories</div>
            </div>
          </div>
        )}
      </section>

      {/* How it works */}
      <section className="bg-secondary/40 border-y">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <h2 className="text-3xl font-bold text-center mb-3">How it works</h2>
          <p className="text-muted-foreground text-center mb-12">Three steps to start saving</p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Tag, title: "Post your code", desc: "Share any referral or affiliate code. Set a claim limit so only the right number of people can use it." },
              { icon: Shield, title: "One account per person", desc: "Strict identity verification ensures fair access. No duplicate accounts, no abuse." },
              { icon: Zap, title: "Claim and save", desc: "Browse codes by category, claim what you need, and the actual code is revealed instantly." },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      {stats && stats.topCategories.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-20">
          <h2 className="text-3xl font-bold text-center mb-3">Popular categories</h2>
          <p className="text-muted-foreground text-center mb-10">Find codes for the things you use every day</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {stats.topCategories.map((cat) => (
              <Link href="/sign-up" key={cat.category}>
                <Badge variant="outline" className="px-5 py-2.5 text-sm cursor-pointer hover:bg-primary/5 hover:border-primary/30 transition-colors">
                  {cat.category}
                  <span className="ml-2 text-muted-foreground">{cat.count}</span>
                </Badge>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Pricing */}
      <section className="bg-secondary/40 border-y">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <h2 className="text-3xl font-bold text-center mb-3">Simple pricing</h2>
          <p className="text-muted-foreground text-center mb-12">Start free, upgrade when you need more</p>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <Card className="border-2">
              <CardContent className="pt-8 pb-8 px-8">
                <div className="font-semibold text-lg mb-1">Free</div>
                <div className="text-4xl font-extrabold mb-1">$0</div>
                <div className="text-muted-foreground text-sm mb-6">Forever free</div>
                <ul className="space-y-3 text-sm mb-8">
                  {["5 code claims per day", "2 code posts per week", "All categories", "Ad-supported"].map(f => (
                    <li key={f} className="flex items-center gap-2 text-muted-foreground">
                      <div className="w-4 h-4 rounded-full bg-muted flex items-center justify-center shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/sign-up">
                  <Button variant="outline" className="w-full">Get Started Free</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <Badge className="bg-primary text-white text-xs">
                  <Star className="w-3 h-3 mr-1" /> Popular
                </Badge>
              </div>
              <CardContent className="pt-8 pb-8 px-8">
                <div className="font-semibold text-lg mb-1 text-primary">Pro</div>
                <div className="text-4xl font-extrabold mb-1">$9.99</div>
                <div className="text-muted-foreground text-sm mb-6">per month</div>
                <ul className="space-y-3 text-sm mb-8">
                  {["Unlimited daily claims", "Unlimited weekly posts", "No ads", "Priority support"].map(f => (
                    <li key={f} className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/sign-up">
                  <Button className="w-full font-semibold">Upgrade to Pro</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-white text-xs font-bold">R</div>
            Referral Hub
          </div>
          <div className="flex items-center gap-1">
            <Lock className="w-3 h-3" /> Strict 1 account per person
          </div>
        </div>
      </footer>
    </div>
  );
}
