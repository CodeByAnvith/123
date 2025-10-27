import { Home, Calendar, User, ClipboardCheck } from "lucide-react";
import { Link, useLocation } from "wouter";

interface NavItem {
  icon: typeof Home;
  label: string;
  path: string;
  testId: string;
}

const navItems: NavItem[] = [
  { icon: Home, label: "Home", path: "/dashboard", testId: "nav-home" },
  { icon: ClipboardCheck, label: "Mark", path: "/mark-attendance", testId: "nav-mark" },
  { icon: Calendar, label: "History", path: "/history", testId: "nav-history" },
  { icon: User, label: "Profile", path: "/profile", testId: "nav-profile" },
];

export function BottomNav() {
  const [location] = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-card-border md:hidden">
      <div className="flex justify-around items-center h-16 px-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;
          
          return (
            <Link key={item.path} href={item.path}>
              <button
                data-testid={item.testId}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? "fill-current" : ""}`} />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
