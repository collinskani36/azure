import { Link, useLocation } from "react-router-dom";
import { Home, Search, Sparkles, User } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function BottomNav() {
  const location = useLocation();
  const { isAuthenticated, user } = useAuth();

  const getDashboardPath = () => {
    if (!isAuthenticated || !user) return "/login";
    switch (user.role) {
      case "tenant": return "/tenant-dashboard";
      case "owner": return "/owner-dashboard";
      case "committee": return "/committee-dashboard";
      case "admin": return "/system-admin";
      default: return "/login";
    }
  };

  const items = [
    { to: "/", icon: Home, label: "Home" },
    { to: "/explore", icon: Search, label: "Explore" },
    { to: "/amenities", icon: Sparkles, label: "Amenities" },
    { to: getDashboardPath(), icon: User, label: isAuthenticated ? "Dashboard" : "Login" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-card/95 backdrop-blur-xl border-t border-border safe-area-bottom">
      <div className="flex items-center justify-around h-16 px-2">
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all min-w-[60px] ${
              isActive(item.to)
                ? "text-primary"
                : "text-muted-foreground"
            }`}
          >
            <item.icon className={`w-5 h-5 ${isActive(item.to) ? "stroke-[2.5]" : ""}`} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
