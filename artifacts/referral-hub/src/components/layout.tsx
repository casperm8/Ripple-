import { Link, useLocation } from "wouter";
import { useUser, useClerk } from "@clerk/react";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, PlusCircle, Tag, List, Settings, Crown, LogOut } from "lucide-react";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { user } = useUser();
  const { signOut } = useClerk();

  const navItems = [
    { href: "/browse", label: "Browse", icon: LayoutDashboard },
    { href: "/post", label: "Post Code", icon: PlusCircle },
    { href: "/my-codes", label: "My Codes", icon: Tag },
    { href: "/my-claims", label: "My Claims", icon: List },
    { href: "/settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col md:flex-row bg-background">
      {/* Sidebar */}
      <aside className="w-full md:w-64 border-r bg-card flex flex-col">
        <div className="p-6">
          <Link href="/browse" className="flex items-center gap-3 font-bold text-xl text-primary tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
              R
            </div>
            Referral Hub
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={`w-full justify-start gap-3 text-sm font-medium ${
                    isActive ? "bg-primary/10 text-primary hover:bg-primary/15" : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t mt-auto">
          <div className="mb-4 p-4 rounded-xl bg-accent text-accent-foreground">
            <h4 className="font-semibold text-sm mb-1 flex items-center gap-2">
              <Crown className="w-4 h-4" /> Go Pro
            </h4>
            <p className="text-xs opacity-90 mb-3">Unlimited codes, zero ads.</p>
            <Link href="/upgrade">
              <Button size="sm" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Upgrade
              </Button>
            </Link>
          </div>

          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-muted overflow-hidden shrink-0">
                {user?.imageUrl && <img src={user.imageUrl} alt="Avatar" />}
              </div>
              <div className="truncate">
                <p className="text-sm font-medium truncate">{user?.fullName || "User"}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => signOut({ redirectUrl: "/" })} title="Log out" data-testid="btn-logout">
              <LogOut className="w-4 h-4 text-muted-foreground" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}