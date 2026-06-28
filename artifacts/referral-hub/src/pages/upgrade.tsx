import { useGetPlans, useGetMe } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Check, Crown, Zap } from "lucide-react";

export function Upgrade() {
  const { data: me } = useGetMe();
  const { data: plans, isLoading } = useGetPlans();

  const isPro = me?.tier === "pro";

  if (isPro) {
    return (
      <div className="p-6 md:p-8 max-w-2xl mx-auto">
        <div className="text-center py-20">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 mx-auto flex items-center justify-center mb-4">
            <Crown className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold mb-2">You're on Pro</h1>
          <p className="text-muted-foreground text-sm">You already have access to all Pro features — unlimited posts, unlimited claims, and no ads.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      <div className="mb-10 text-center">
        <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
          <Crown className="w-3 h-3 mr-1" /> Upgrade
        </Badge>
        <h1 className="text-3xl font-bold mb-3">Go Pro, go unlimited</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Remove all limits and ads. Post as many codes as you want, claim as many as you need.
        </p>
      </div>

      {/* Comparison */}
      <div className="grid md:grid-cols-2 gap-4 mb-10 max-w-2xl mx-auto">
        <Card className="border-2">
          <CardContent className="pt-6 pb-6">
            <h3 className="font-semibold text-base mb-4 text-muted-foreground">Free</h3>
            <ul className="space-y-2.5 text-sm">
              {["5 claims per day", "2 posts per week", "Ad-supported"].map(f => (
                <li key={f} className="flex items-center gap-2 text-muted-foreground">
                  <div className="w-4 h-4 shrink-0 rounded-full bg-muted" />
                  {f}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-2 border-primary">
          <CardContent className="pt-6 pb-6">
            <h3 className="font-semibold text-base mb-4 text-primary flex items-center gap-1.5">
              <Crown className="w-4 h-4" /> Pro
            </h3>
            <ul className="space-y-2.5 text-sm">
              {["Unlimited daily claims", "Unlimited weekly posts", "Zero ads", "Priority support"].map(f => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Plans */}
      {isLoading ? (
        <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {[1, 2].map(i => <Skeleton key={i} className="h-48 rounded-xl" />)}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {plans?.map(plan => (
            <Card key={plan.priceId} className="border-2 border-primary/30 hover:border-primary transition-colors">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="font-semibold">{plan.interval === "year" ? "Annual" : "Monthly"}</div>
                    {plan.interval === "year" && (
                      <Badge className="bg-green-100 text-green-700 border-green-200 text-xs mt-1">Save 33%</Badge>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-extrabold">${(plan.amount / 100).toFixed(2)}</div>
                    <div className="text-xs text-muted-foreground">/{plan.interval}</div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-muted/40 border text-center mb-4">
                  <Zap className="w-5 h-5 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Payments require Stripe to be configured.<br />
                    Contact the app owner to enable billing.
                  </p>
                </div>

                <Button className="w-full font-semibold" disabled>
                  Coming Soon
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
