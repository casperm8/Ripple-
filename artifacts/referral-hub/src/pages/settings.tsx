import { useGetMe } from "@workspace/api-client-react";
import { useUser, useClerk } from "@clerk/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { Crown, LogOut, Shield, Zap, Tag } from "lucide-react";
import { Link } from "wouter";

export function Settings() {
  const { user } = useUser();
  const { signOut } = useClerk();
  const { data: me, isLoading } = useGetMe();

  const isPro = me?.tier === "pro";
  const requestsToday = me?.requestsToday ?? 0;
  const dailyLimit = me?.dailyRequestLimit ?? 5;
  const weeklyPostsUsed = me?.codesPostedThisWeek ?? 0;
  const weeklyLimit = me?.weeklyPostLimit ?? 2;

  return (
    <div className="p-6 md:p-8 max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Settings</h1>
        <p className="text-muted-foreground text-sm">Your account and subscription details</p>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-32 rounded-xl" />
          <Skeleton className="h-40 rounded-xl" />
        </div>
      ) : (
        <div className="space-y-4">
          {/* Profile card */}
          <Card>
            <CardContent className="pt-6 pb-6">
              <div className="flex items-center gap-4 mb-6">
                {user?.imageUrl ? (
                  <img src={user.imageUrl} alt="Avatar" className="w-14 h-14 rounded-full object-cover" />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-xl font-bold text-primary">
                      {(user?.fullName || user?.emailAddresses?.[0]?.emailAddress || "U")[0].toUpperCase()}
                    </span>
                  </div>
                )}
                <div>
                  <div className="font-semibold text-lg">{user?.fullName || "User"}</div>
                  <div className="text-sm text-muted-foreground">{me?.email}</div>
                  <Badge className={`mt-1 text-xs ${isPro ? "bg-primary/10 text-primary border-primary/20" : "bg-secondary text-secondary-foreground"}`}>
                    {isPro ? <><Crown className="w-3 h-3 mr-1" /> Pro</> : "Free"}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/40 rounded-lg p-3">
                <Shield className="w-3.5 h-3.5 shrink-0" />
                Account created {me?.createdAt ? new Date(me.createdAt).toLocaleDateString() : "—"}
              </div>
            </CardContent>
          </Card>

          {/* Usage stats */}
          {!isPro && (
            <Card>
              <CardContent className="pt-6 pb-6">
                <h3 className="font-semibold text-base mb-5">Usage limits</h3>
                <div className="space-y-5">
                  {dailyLimit !== null && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2 text-sm font-medium">
                          <Zap className="w-3.5 h-3.5 text-primary" /> Daily claims
                        </div>
                        <span className="text-sm font-semibold">{requestsToday} / {dailyLimit}</span>
                      </div>
                      <Progress value={(requestsToday / dailyLimit) * 100} className="h-2" />
                      <p className="text-xs text-muted-foreground mt-1">Resets at midnight</p>
                    </div>
                  )}

                  {weeklyLimit !== null && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2 text-sm font-medium">
                          <Tag className="w-3.5 h-3.5 text-primary" /> Weekly posts
                        </div>
                        <span className="text-sm font-semibold">{weeklyPostsUsed} / {weeklyLimit}</span>
                      </div>
                      <Progress value={(weeklyPostsUsed / weeklyLimit) * 100} className="h-2" />
                      <p className="text-xs text-muted-foreground mt-1">Resets every Sunday</p>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-5 border-t">
                  <Link href="/upgrade">
                    <Button className="w-full gap-2 font-semibold">
                      <Crown className="w-4 h-4" /> Upgrade to Pro — Remove all limits
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}

          {isPro && (
            <Card className="border-primary/30 bg-primary/5">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-center gap-3 mb-2">
                  <Crown className="w-5 h-5 text-primary" />
                  <span className="font-semibold text-primary">Pro Plan Active</span>
                </div>
                <p className="text-sm text-muted-foreground mb-4">You have unlimited posts, unlimited claims, and no ads.</p>
                <Button variant="outline" size="sm" disabled className="text-muted-foreground">
                  Billing portal (requires Stripe)
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Sign out */}
          <Card>
            <CardContent className="pt-6 pb-6">
              <Button
                variant="outline"
                className="w-full gap-2 text-muted-foreground border-destructive/30 hover:bg-destructive/5 hover:text-destructive"
                onClick={() => signOut({ redirectUrl: "/" })}
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
