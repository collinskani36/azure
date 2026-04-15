import { Link, useLocation, useNavigate } from "react-router-dom";
import { Building2, Menu, X } from "lucide-react";
import { useState, useRef } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, user, logout, loginAsAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Triple-tap logo to access hidden admin login
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleLogoTap = () => {
    tapCountRef.current += 1;
    if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
    if (tapCountRef.current >= 3) {
      tapCountRef.current = 0;
      loginAsAdmin();
      navigate("/system-admin");
    } else {
      tapTimerRef.current = setTimeout(() => {
        tapCountRef.current = 0;
      }, 600);
    }
  };

  const links = [
    { to: "/", label: "Home" },
    { to: "/explore", label: "Explore" },
    { to: "/amenities", label: "Amenities" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          <button
            onClick={handleLogoTap}
            className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center"
            aria-label="Azure Living"
          >
            <Building2 className="w-5 h-5 text-primary-foreground" />
          </button>
          <Link to="/" className="font-bold text-lg">
            <span className="text-gradient font-extrabold hidden sm:inline">Azure Living</span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive(l.to) ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-muted-foreground">Hi, {user?.name}</span>
              <Button variant="outline" size="sm" onClick={logout}>Logout</Button>
            </>
          ) : (
            <Link to="/login">
              <Button size="sm" className="gradient-primary text-primary-foreground border-0">Sign In</Button>
            </Link>
          )}
        </div>

        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-card border-b border-border animate-fade-in">
          <nav className="container py-4 flex flex-col gap-2">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium ${
                  isActive(l.to) ? "bg-primary/10 text-primary" : "text-muted-foreground"
                }`}
              >{l.label}</Link>
            ))}
            {isAuthenticated ? (
              <button onClick={() => { logout(); setOpen(false); }} className="px-4 py-3 text-left text-sm text-destructive">Logout</button>
            ) : (
              <Link to="/login" onClick={() => setOpen(false)} className="px-4 py-3 text-sm font-medium text-primary">Sign In</Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
