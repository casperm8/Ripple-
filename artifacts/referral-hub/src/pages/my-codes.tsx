import { useState } from "react";
import { useGetMyCodes, useGetMe } from "@workspace/api-client-react";
import { CodeCard } from "@/components/code-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { PlusCircle, ChevronLeft, ChevronRight, Tag } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { queryClient } from "@/lib/queryClient";

export function MyCodes() {
  const [page, setPage] = useState(1);
  const { data: me } = useGetMe();
  const { data, isLoading } = useGetMyCodes({ page, limit: 12 });

  const isFree = !me || me.tier === "free";
  const weeklyPostsUsed = me?.codesPostedThisWeek ?? 0;
  const weeklyLimit = me?.weeklyPostLimit ?? 2;

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-1">My Codes</h1>
          <p className="text-muted-foreground text-sm">Codes you've posted for the community</p>
        </div>
        <Link href="/post">
          <Button className="gap-2">
            <PlusCircle className="w-4 h-4" /> Post Code
          </Button>
        </Link>
      </div>

      {isFree && me && weeklyLimit !== null && (
        <div className="mb-6 p-4 rounded-xl border bg-accent/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Weekly posts used</span>
            <span className="text-sm font-semibold text-primary">{weeklyPostsUsed} / {weeklyLimit}</span>
          </div>
          <Progress value={(weeklyPostsUsed / weeklyLimit) * 100} className="h-2" />
        </div>
      )}

      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-xl border p-4 space-y-3">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-14 w-full rounded-lg" />
            </div>
          ))}
        </div>
      ) : data?.codes.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 rounded-2xl bg-muted mx-auto flex items-center justify-center mb-4">
            <Tag className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg mb-2">No codes posted yet</h3>
          <p className="text-muted-foreground text-sm mb-6">Share your first referral or affiliate code with the community</p>
          <Link href="/post">
            <Button className="gap-2">
              <PlusCircle className="w-4 h-4" /> Post Your First Code
            </Button>
          </Link>
        </div>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data?.codes.map(code => (
              <CodeCard
                key={code.id}
                code={code}
                onDelete={() => queryClient.invalidateQueries({ queryKey: ["/api/users/me/codes"] })}
              />
            ))}
          </div>

          {data && data.totalPages > 1 && (
            <div className="flex items-center justify-between mt-8">
              <Button variant="outline" size="sm" onClick={() => setPage(p => p - 1)} disabled={page === 1} className="gap-2">
                <ChevronLeft className="w-4 h-4" /> Previous
              </Button>
              <span className="text-sm text-muted-foreground">Page {page} of {data.totalPages}</span>
              <Button variant="outline" size="sm" onClick={() => setPage(p => p + 1)} disabled={page >= data.totalPages} className="gap-2">
                Next <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
