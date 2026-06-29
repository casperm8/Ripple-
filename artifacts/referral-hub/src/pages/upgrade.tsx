import { useGetPlans, useGetMe } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Check, Crown, Zap } from "lucide-react";

export function Upgrade() {
  const { data: me } = useGetMe();
  const { data: plans, isLoading } = useGetPlans();
  const isPro = me?.tier === "pro";

  if (isPro) {
    return (
      <div>
        <div
          className="px-8 py-8"
          style={{ background: "linear-gradient(135deg, #312E81 0%, #4338CA 100%)" }}
        >
          <div className="max-w-2xl">
            <h1 className="text-2xl font-bold text-white mb-1">Upgrade</h1>
            <p className="text-white/60 text-sm">Manage your subscription</p>
          </div>
        </div>
        <div className="max-w-2xl mx-auto px-8 py-16 text-center">
          <div
            className="w-20 h-20 rounded-3xl mx-auto flex items-center justify-center mb-5"
            style={{ background: "linear-gradient(135deg, #3730A3, #5B21B6)" }}
          >
            <Crown className="w-10 h-10 text-yellow-300" />
          </div>
          <h2 className="text-2xl font-bold mb-2">You're on Pro</h2>
          <p className="text-muted-foreground">
            You already have unlimited posts, unlimited claims, and no ads.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Gradient header */}
      <div
        className="px-8 py-12 text-center"
        style={{ background: "linear-gradient(135deg, #312E81 0%, #4338CA 100%)" }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-400 text-yellow-900 text-sm font-semibold mb-5">
          <Crown className="w-3.5 h-3.5" /> Upgrade
        </div>
        <h1 className="text-3xl font-extrabold text-white mb-3">Go Pro, go unlimited</h1>
        <p className="text-white/65 max-w-md mx-auto">
          Remove all limits and ads. Post and claim as many codes as you want.
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-8 py-10">
        {/* Comparison */}
        <div className="grid md:grid-cols-2 gap-5 mb-10">
          {/* Free */}
          <div className="rounded-2xl border-2 bg-card p-7">
            <div className="text-muted-foreground font-semibold mb-5">Free</div>
            <ul className="space-y-3">
              {["5 claims / day", "2 posts / week", "Ad-supported"].map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="w-4 h-4 rounded-full bg-muted flex items-center justify-center shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
                  </div>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Pro */}
          <div
            className="rounded-2xl p-7 text-white"
            style={{ background: "linear-gradient(135deg, #3730A3, #5B21B6)" }}
          >
            <div className="flex items-center gap-2 font-semibold mb-5 text-white">
              <Crown className="w-4 h-4 text-yellow-300" /> Pro
            </div>
            <ul className="space-y-3">
              {["Unlimited daily claims", "Unlimited weekly posts", "Zero ads", "Priority support"].map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-white/85">
                  <Check className="w-4 h-4 text-yellow-300 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Plan cards */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 gap-4">
            {[1, 2].map((i) => <Skeleton key={i} className="h-44 rounded-xl" />)}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-5">
            {plans?.map((plan) => (
              <div
                key={plan.priceId}
                className="rounded-2xl border-2 border-primary/20 bg-card p-7 hover:border-primary/40 transition-colors"
              >
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <div className="font-semibold text-base">
                      {plan.interval === "year" ? "Annual" : "Monthly"}
                    </div>
                    {plan.interval === "year" && (
                      <span className="inline-block mt-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                        Save 33%
                      </span>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-extrabold">${(plan.amount / 100).toFixed(2)}</div>
                    <div className="text-xs text-muted-foreground">/{plan.interval}</div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-muted/40 border text-center mb-5">
                  <Zap className="w-5 h-5 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Payments require Stripe to be configured.
                  </p>
                </div>

                <Button className="w-full font-semibold" disabled>
                  Coming Soon
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
