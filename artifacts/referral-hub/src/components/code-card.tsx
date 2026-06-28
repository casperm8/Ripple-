import { useState } from "react";
import { Code, ClaimResult } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Copy, ExternalLink, Gift, Clock, Trash } from "lucide-react";
import { useClaimCode, useDeleteCode } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";

export function CodeCard({
  code,
  showActions = true,
  onDelete,
}: {
  code: Code;
  showActions?: boolean;
  onDelete?: () => void;
}) {
  const { toast } = useToast();
  const claimMutation = useClaimCode();
  const deleteMutation = useDeleteCode();
  const [revealedValue, setRevealedValue] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const isAvailable = code.claimCount < code.maxClaims && !code.isExpired;

  const handleClaim = () => {
    claimMutation.mutate(
      { id: code.id },
      {
        onSuccess: (data: ClaimResult) => {
          setRevealedValue(data.code);
          toast({ title: "Code Claimed!", description: "You can now use this code." });
          queryClient.invalidateQueries({ queryKey: ["/api/codes"] });
          queryClient.invalidateQueries({ queryKey: ["/api/users/me/codes"] });
          queryClient.invalidateQueries({ queryKey: ["/api/users/me/claims"] });
        },
        onError: (err: any) => {
          toast({
            title: "Claim Failed",
            description: err.message || "Failed to claim code.",
            variant: "destructive",
          });
        },
      }
    );
  };

  const handleCopy = async () => {
    if (revealedValue) {
      await navigator.clipboard.writeText(revealedValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({ title: "Copied to clipboard!" });
    }
  };

  const handleDelete = () => {
    deleteMutation.mutate(
      { id: code.id },
      {
        onSuccess: () => {
          toast({ title: "Code Deleted" });
          if (onDelete) onDelete();
          queryClient.invalidateQueries({ queryKey: ["/api/users/me/codes"] });
          queryClient.invalidateQueries({ queryKey: ["/api/codes"] });
        },
      }
    );
  };

  return (
    <Card className="flex flex-col h-full hover:shadow-md transition-shadow duration-200">
      <CardHeader className="pb-3 flex flex-row justify-between items-start">
        <div className="space-y-1.5">
          <Badge variant="outline" className="text-xs bg-secondary mb-1">
            {code.category}
          </Badge>
          <h3 className="font-semibold text-lg leading-tight line-clamp-2" title={code.title}>
            {code.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {code.description}
          </p>
        </div>
        {code.isMine && showActions && (
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive shrink-0 -mt-2 -mr-2" onClick={handleDelete} data-testid={`btn-delete-${code.id}`}>
            <Trash className="w-4 h-4" />
          </Button>
        )}
      </CardHeader>

      <CardContent className="flex-1 pb-4">
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
          <span className="flex items-center gap-1">
            <Gift className="w-3 h-3" />
            {code.maxClaims - code.claimCount} claims left
          </span>
          {code.expiresAt && (
            <span className="flex items-center gap-1 text-orange-600">
              <Clock className="w-3 h-3" />
              Expires {new Date(code.expiresAt).toLocaleDateString()}
            </span>
          )}
        </div>

        {revealedValue ? (
          <div className="flex items-center gap-2 p-3 bg-secondary/50 border border-secondary rounded-lg">
            <code className="text-sm font-mono flex-1 text-center font-bold tracking-wider text-primary">
              {revealedValue}
            </code>
            <Button variant="ghost" size="icon" onClick={handleCopy} className="h-8 w-8 shrink-0">
              {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
            </Button>
          </div>
        ) : code.isClaimedByMe ? (
          <div className="text-center p-3 bg-green-50 text-green-700 rounded-lg text-sm font-medium border border-green-200">
            Already Claimed (See My Claims)
          </div>
        ) : (
          <div className="h-14 flex items-center justify-center rounded-lg border border-dashed bg-muted/30">
            <span className="text-muted-foreground font-mono tracking-widest text-sm font-medium">••••••••••••</span>
          </div>
        )}
      </CardContent>

      {showActions && !revealedValue && !code.isClaimedByMe && !code.isMine && (
        <CardFooter className="pt-0">
          <Button
            className="w-full font-semibold"
            disabled={!isAvailable || claimMutation.isPending}
            onClick={handleClaim}
            data-testid={`btn-claim-${code.id}`}
          >
            {claimMutation.isPending ? "Claiming..." : isAvailable ? "Claim Code" : "Unavailable"}
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}