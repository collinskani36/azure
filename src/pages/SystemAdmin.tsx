import { Shield, Users, Building, Settings, Activity, BarChart3 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";
import { units, mockUsers, bookings, fines, payments } from "@/data/mock";

export default function SystemAdmin() {
  const { user } = useAuth();

  // TODO: connect to backend (Supabase) - implement real admin auth & authorization
  const platformStats = [
    { icon: Users, label: "Total Users", value: mockUsers.length, color: "gradient-primary" },
    { icon: Building, label: "Total Units", value: units.length, color: "gradient-accent" },
    { icon: Activity, label: "Active Bookings", value: bookings.filter(b => b.status !== "cancelled").length, color: "gradient-primary" },
    { icon: BarChart3, label: "Revenue", value: `$${payments.reduce((s, p) => s + p.amount, 0)}`, color: "gradient-accent" },
  ];

  return (
    <div className="container py-6 max-w-3xl">
      <div className="flex items-center gap-3 mb-1">
        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
          <Shield className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">System Administration</h1>
          <p className="text-muted-foreground text-sm">Platform oversight · {user?.name}</p>
        </div>
      </div>

      <div className="mt-4 mb-6 p-3 bg-destructive/10 rounded-xl text-xs text-destructive font-medium">
        🔒 Restricted area — Admin access only
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full mb-6 flex">
          <TabsTrigger value="overview" className="flex-1 text-xs">Overview</TabsTrigger>
          <TabsTrigger value="users" className="flex-1 text-xs">Users</TabsTrigger>
          <TabsTrigger value="finances" className="flex-1 text-xs">Finances</TabsTrigger>
          <TabsTrigger value="settings" className="flex-1 text-xs">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid grid-cols-2 gap-4 mb-6">
            {platformStats.map((s, i) => (
              <div key={s.label} className="bg-card rounded-2xl p-5 shadow-card animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center mb-3`}>
                  <s.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="text-2xl font-bold">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Recent activity */}
          <div className="bg-card rounded-2xl p-5 shadow-card animate-fade-in">
            <h2 className="font-semibold mb-4">Recent Platform Activity</h2>
            <div className="space-y-2">
              {bookings.map((b) => (
                <div key={b.id} className="flex items-center justify-between p-3 bg-muted rounded-xl">
                  <div>
                    <div className="font-medium text-sm">{b.guestName}</div>
                    <div className="text-xs text-muted-foreground">{b.checkIn} → {b.checkOut}</div>
                  </div>
                  <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                    b.status === "confirmed" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                  }`}>{b.status}</span>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="users">
          <div className="bg-card rounded-2xl p-5 shadow-card animate-fade-in">
            <h2 className="font-semibold mb-4">All Platform Users</h2>
            {/* TODO: connect to backend - user management CRUD */}
            <div className="space-y-2">
              {mockUsers.map((u) => (
                <div key={u.id} className="flex items-center justify-between p-3 bg-muted rounded-xl">
                  <div>
                    <div className="font-medium text-sm">{u.name}</div>
                    <div className="text-xs text-muted-foreground">{u.email}</div>
                  </div>
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary capitalize">
                    {u.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="finances">
          <div className="bg-card rounded-2xl p-5 shadow-card animate-fade-in">
            <h2 className="font-semibold mb-4">Platform-wide Finances</h2>
            {/* TODO: connect to backend - aggregated financial data */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-muted rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-primary">${payments.reduce((s, p) => s + p.amount, 0)}</div>
                <div className="text-xs text-muted-foreground">Total Payments</div>
              </div>
              <div className="bg-muted rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-destructive">${fines.filter(f => f.status === "unpaid").reduce((s, f) => s + f.amount, 0)}</div>
                <div className="text-xs text-muted-foreground">Outstanding Fines</div>
              </div>
            </div>
            <div className="space-y-2">
              {payments.map((p) => (
                <div key={p.id} className="flex items-center justify-between p-3 bg-muted rounded-xl">
                  <div>
                    <div className="font-medium text-sm">{p.description}</div>
                    <div className="text-xs text-muted-foreground">{p.date} · {p.type}</div>
                  </div>
                  <div className="font-bold text-sm">${p.amount}</div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="settings">
          <div className="bg-card rounded-2xl p-5 shadow-card animate-fade-in">
            <div className="flex items-center gap-2 mb-4">
              <Settings className="w-5 h-5 text-muted-foreground" />
              <h2 className="font-semibold">System Configuration</h2>
            </div>
            {/* TODO: connect to backend - system settings */}
            <div className="space-y-3">
              {[
                { label: "Platform Name", value: "Azure Living" },
                { label: "Max Committee Members", value: "5" },
                { label: "Admin Accounts", value: "2" },
                { label: "Payment Gateway", value: "Not configured" },
                { label: "Email Notifications", value: "Disabled" },
              ].map((setting) => (
                <div key={setting.label} className="flex items-center justify-between p-3 bg-muted rounded-xl">
                  <span className="text-sm font-medium">{setting.label}</span>
                  <span className="text-sm text-muted-foreground">{setting.value}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              // TODO: connect to backend — full system configuration panel
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
