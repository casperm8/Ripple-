import { useState } from "react";
import { useGetMyClaims } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight, List, Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

function ClaimRow({ claim }: { claim: any }) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(claim.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({ title: "Copied to clipboard!" });
  };

  return (
    <Card className="hover:shadow-sm transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <Badge variant="outline" className="text-xs bg-secondary shrink-0">{claim.category}</Badge>
              <span className="text-xs text-muted-foreground">
                Claimed {new Date(claim.claimedAt).toLocaleDateString()}
              </span>
            </div>
            <h3 className="font-semibold text-base truncate mb-3">{claim.codeTitle}</h3>
            <div className="flex items-center gap-2 p-2.5 bg-secondary/50 border border-secondary rounded-lg">
              <code className="text-sm font-mono font-bold tracking-widest text-primary flex-1">{claim.code}</code>
              <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0" onClick={handleCopy}>
                {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function MyClaims() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useGetMyClaims({ page, limit: 20 });

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">My Claims</h1>
        <p className="text-muted-foreground text-sm">Codes you've claimed and their revealed values</p>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="rounded-xl border p-5 space-y-3">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-10 w-full rounded-lg" />
            </div>
          ))}
        </div>
      ) : data?.claims.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 rounded-2xl bg-muted mx-auto flex items-center justify-center mb-4">
            <List className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg mb-2">No claimed codes yet</h3>
          <p className="text-muted-foreground text-sm mb-6">Browse codes and claim them to see their values here</p>
          <Link href="/browse">
            <Button>Browse Codes</Button>
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            {data?.claims.map(claim => <ClaimRow key={claim.id} claim={claim} />)}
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
