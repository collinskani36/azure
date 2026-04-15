import { useNavigate } from "react-router-dom";
import { Home, Key, Users } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { UserRole } from "@/data/mock";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  // TODO: connect to backend (Supabase) - replace with real auth
  const handleLogin = (role: UserRole) => {
    login(role);
    switch (role) {
      case "tenant": navigate("/tenant-dashboard"); break;
      case "owner": navigate("/owner-dashboard"); break;
      case "committee": navigate("/committee-dashboard"); break;
      default: navigate("/");
    }
  };

  const roles = [
    { role: "tenant" as UserRole, icon: Home, label: "Tenant", desc: "View your unit, bills & payments" },
    { role: "owner" as UserRole, icon: Key, label: "Owner", desc: "Manage properties & finances" },
    { role: "committee" as UserRole, icon: Users, label: "Management Committee", desc: "Governance & building management" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md animate-scale-in">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold">Welcome Back</h1>
          <p className="text-muted-foreground text-sm mt-2">Select your role to continue</p>
        </div>

        <div className="space-y-3">
          {roles.map((r) => (
            <button
              key={r.role}
              onClick={() => handleLogin(r.role)}
              className="w-full flex items-center gap-4 bg-card rounded-2xl p-5 shadow-card hover:shadow-elevated transition-all hover:-translate-y-0.5 text-left"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <r.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="font-semibold">{r.label}</div>
                <div className="text-sm text-muted-foreground">{r.desc}</div>
              </div>
            </button>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8">
          Guests can browse without logging in
        </p>
      </div>
    </div>
  );
}
