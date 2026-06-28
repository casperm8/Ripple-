import { useState } from "react";
import { useLocation } from "wouter";
import { useCreateCode, useGetMe } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import { Link } from "wouter";
import { AlertCircle, Crown } from "lucide-react";

const CATEGORIES = ["Finance", "Food & Dining", "Crypto", "Technology", "Travel", "Entertainment", "Productivity", "Shopping", "Health", "Gaming", "Other"];

export function PostCode() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const { data: me } = useGetMe();
  const createCode = useCreateCode();

  const [form, setForm] = useState({
    title: "",
    description: "",
    code: "",
    category: "",
    maxClaims: "50",
    expiresAt: "",
  });

  const isFree = !me || me.tier === "free";
  const weeklyPostsUsed = me?.codesPostedThisWeek ?? 0;
  const weeklyLimit = me?.weeklyPostLimit ?? 2;
  const atLimit = isFree && weeklyLimit !== null && weeklyPostsUsed >= weeklyLimit;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.code || !form.category) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }

    createCode.mutate(
      {
        data: {
          title: form.title,
          description: form.description,
          code: form.code,
          category: form.category,
          maxClaims: parseInt(form.maxClaims) || 50,
          expiresAt: form.expiresAt || null,
        },
      },
      {
        onSuccess: () => {
          toast({ title: "Code Posted!", description: "Your referral code is now live." });
          queryClient.invalidateQueries({ queryKey: ["/api/users/me/codes"] });
          queryClient.invalidateQueries({ queryKey: ["/api/codes"] });
          setLocation("/my-codes");
        },
        onError: (err: any) => {
          toast({ title: "Failed to post", description: err.message || "Something went wrong.", variant: "destructive" });
        },
      }
    );
  };

  return (
    <div className="p-6 md:p-8 max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Post a Code</h1>
        <p className="text-muted-foreground text-sm">Share your referral or affiliate code with the community</p>
      </div>

      {isFree && me && weeklyLimit !== null && (
        <div className="mb-6 p-4 rounded-xl border bg-accent/20 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Weekly posts used</p>
            <p className="text-xs text-muted-foreground">{weeklyPostsUsed} of {weeklyLimit} this week</p>
          </div>
          <Badge variant={atLimit ? "destructive" : "secondary"}>
            {weeklyPostsUsed}/{weeklyLimit}
          </Badge>
        </div>
      )}

      {atLimit ? (
        <Card className="border-2 border-primary/30 bg-primary/5">
          <CardContent className="pt-8 pb-8 text-center">
            <Crown className="w-10 h-10 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-lg mb-2">Weekly post limit reached</h3>
            <p className="text-muted-foreground text-sm mb-6">
              Free accounts can post 2 codes per week. Upgrade to Pro for unlimited posts.
            </p>
            <Link href="/upgrade">
              <Button className="font-semibold gap-2">
                <Crown className="w-4 h-4" /> Upgrade to Pro
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <AlertCircle className="w-3.5 h-3.5" />
              The actual code value is only revealed to users who claim it
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <Label htmlFor="title">Title <span className="text-destructive">*</span></Label>
                <Input
                  id="title"
                  placeholder="e.g. Robinhood — Free Stock for New Users"
                  maxLength={100}
                  value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="description">Description <span className="text-destructive">*</span></Label>
                <Textarea
                  id="description"
                  placeholder="What does this code give the claimer? Any requirements?"
                  maxLength={500}
                  rows={3}
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="code">Referral Code <span className="text-destructive">*</span></Label>
                <Input
                  id="code"
                  placeholder="e.g. ALICE2024"
                  maxLength={100}
                  value={form.code}
                  onChange={e => setForm(f => ({ ...f, code: e.target.value.toUpperCase() }))}
                  className="font-mono tracking-widest"
                />
                <p className="text-xs text-muted-foreground">This will only be revealed after someone claims the code</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Category <span className="text-destructive">*</span></Label>
                  <Select value={form.category} onValueChange={v => setForm(f => ({ ...f, category: v }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="maxClaims">Max Claims <span className="text-destructive">*</span></Label>
                  <Input
                    id="maxClaims"
                    type="number"
                    min={1}
                    max={1000}
                    value={form.maxClaims}
                    onChange={e => setForm(f => ({ ...f, maxClaims: e.target.value }))}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="expiresAt">Expiry Date (optional)</Label>
                <Input
                  id="expiresAt"
                  type="datetime-local"
                  value={form.expiresAt}
                  onChange={e => setForm(f => ({ ...f, expiresAt: e.target.value }))}
                />
              </div>

              <Button type="submit" className="w-full font-semibold" disabled={createCode.isPending}>
                {createCode.isPending ? "Posting..." : "Post Code"}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
