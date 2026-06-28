import { useState } from "react";
import { useListCodes, useGetMe } from "@workspace/api-client-react";
import { CodeCard } from "@/components/code-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const CATEGORIES = ["Finance", "Food & Dining", "Crypto", "Technology", "Travel", "Entertainment", "Productivity", "Shopping", "Health", "Gaming"];

function AdBanner() {
  return (
    <div className="w-full rounded-xl border-2 border-dashed border-muted bg-muted/30 flex items-center justify-center py-4 px-6 gap-3 my-4">
      <div className="text-xs text-muted-foreground uppercase tracking-widest font-medium">Advertisement</div>
      <div className="flex-1 h-12 bg-muted/60 rounded-lg" />
    </div>
  );
}

export function Browse() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState<string | undefined>();
  const [searchTimeout, setSearchTimeout] = useState<ReturnType<typeof setTimeout> | null>(null);

  const { data: me } = useGetMe();
  const isFree = !me || me.tier === "free";
  const requestsToday = me?.requestsToday ?? 0;
  const dailyLimit = me?.dailyRequestLimit ?? 5;

  const { data, isLoading } = useListCodes({
    page,
    limit: 12,
    ...(debouncedSearch ? { search: debouncedSearch } : {}),
    ...(category ? { category } : {}),
  });

  const handleSearchChange = (val: string) => {
    setSearch(val);
    if (searchTimeout) clearTimeout(searchTimeout);
    const t = setTimeout(() => { setDebouncedSearch(val); setPage(1); }, 400);
    setSearchTimeout(t);
  };

  const handleCategory = (cat: string) => {
    setCategory(prev => prev === cat ? undefined : cat);
    setPage(1);
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Browse Codes</h1>
        <p className="text-muted-foreground text-sm">Discover referral and affiliate codes shared by the community</p>
      </div>

      {isFree && me && (
        <div className="mb-6 p-4 rounded-xl border bg-accent/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Daily claims used</span>
            <span className="text-sm font-semibold text-primary">{requestsToday} / {dailyLimit}</span>
          </div>
          <Progress value={(requestsToday / (dailyLimit ?? 5)) * 100} className="h-2" />
          {dailyLimit !== null && requestsToday >= dailyLimit && (
            <p className="text-xs text-destructive mt-2 font-medium">Daily limit reached. Upgrade to Pro for unlimited claims.</p>
          )}
        </div>
      )}

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search codes by title or description..."
          value={search}
          onChange={e => handleSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {CATEGORIES.map(cat => (
          <Badge
            key={cat}
            variant={category === cat ? "default" : "outline"}
            className="cursor-pointer hover:bg-primary/10 transition-colors"
            onClick={() => handleCategory(cat)}
          >
            {cat}
          </Badge>
        ))}
      </div>

      {isFree && <AdBanner />}

      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="rounded-xl border p-4 space-y-3">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-14 w-full rounded-lg" />
              <Skeleton className="h-10 w-full rounded-lg" />
            </div>
          ))}
        </div>
      ) : data?.codes.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 rounded-2xl bg-muted mx-auto flex items-center justify-center mb-4">
            <Search className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg mb-2">No codes found</h3>
          <p className="text-muted-foreground text-sm">Try a different search or category</p>
        </div>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data?.codes.map(code => (
              <CodeCard key={code.id} code={code} />
            ))}
          </div>

          {isFree && data && data.codes.length > 6 && <AdBanner />}

          {data && data.totalPages > 1 && (
            <div className="flex items-center justify-between mt-8">
              <Button variant="outline" size="sm" onClick={() => setPage(p => p - 1)} disabled={page === 1} className="gap-2">
                <ChevronLeft className="w-4 h-4" /> Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {page} of {data.totalPages}
              </span>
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
