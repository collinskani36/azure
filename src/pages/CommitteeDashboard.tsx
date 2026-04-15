import { Building, Users, Sparkles, CalendarCheck, TrendingUp } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";
import { units, amenities, bookings } from "@/data/mock";
import VotingSection from "@/components/sections/VotingSection";
import FinesPayments from "@/components/sections/FinesPayments";

export default function CommitteeDashboard() {
  const { user } = useAuth();
  // TODO: connect to backend (Supabase)
  const stats = [
    { icon: Building, label: "Total Units", value: units.length, color: "gradient-primary" },
    { icon: Users, label: "Occupied", value: units.filter((u) => u.status === "occupied").length, color: "gradient-accent" },
    { icon: Sparkles, label: "Amenities", value: amenities.length, color: "gradient-primary" },
    { icon: CalendarCheck, label: "Bookings", value: bookings.length, color: "gradient-accent" },
  ];

  return (
    <div className="container py-6 max-w-3xl">
      <h1 className="text-2xl font-bold mb-1">Welcome, {user?.name}</h1>
      <p className="text-muted-foreground text-sm mb-6">Management Committee</p>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full mb-6 flex">
          <TabsTrigger value="overview" className="flex-1 text-xs">Overview</TabsTrigger>
          <TabsTrigger value="units" className="flex-1 text-xs">Units</TabsTrigger>
          <TabsTrigger value="amenities" className="flex-1 text-xs">Amenities</TabsTrigger>
          <TabsTrigger value="voting" className="flex-1 text-xs">Voting</TabsTrigger>
          <TabsTrigger value="finances" className="flex-1 text-xs">Finances</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid grid-cols-2 gap-4 mb-6">
            {stats.map((s, i) => (
              <div key={s.label} className="bg-card rounded-2xl p-5 shadow-card animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center mb-3`}>
                  <s.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="text-2xl font-bold">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="bg-card rounded-2xl p-5 shadow-card animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h2 className="font-semibold mb-4">Recent Bookings</h2>
            {bookings.length > 0 ? (
              <div className="space-y-2">
                {bookings.map((b) => (
                  <div key={b.id} className="flex items-center justify-between p-3 bg-muted rounded-xl">
                    <div>
                      <div className="font-medium text-sm">{b.guestName}</div>
                      <div className="text-xs text-muted-foreground">{b.checkIn} → {b.checkOut}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-sm">KES {b.total}</div>
                      <span className={`text-xs ${b.status === "confirmed" ? "text-emerald-600" : "text-amber-600"}`}>{b.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground text-sm">
                <TrendingUp className="w-8 h-8 mx-auto mb-2 text-muted-foreground/50" />
                No bookings yet
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="units">
          <div className="bg-card rounded-2xl p-5 shadow-card animate-fade-in">
            <h2 className="font-semibold mb-4">All Units</h2>
            <div className="space-y-2">
              {units.map((unit) => (
                <div key={unit.id} className="flex items-center justify-between p-3 bg-muted rounded-xl">
                  <div>
                    <div className="font-medium text-sm">{unit.name}</div>
                    <div className="text-xs text-muted-foreground">Floor {unit.floor} · {unit.bedrooms}BR</div>
                  </div>
                  <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                    unit.status === "occupied" ? "bg-emerald-100 text-emerald-700" :
                    unit.status === "vacant" ? "bg-primary/10 text-primary" :
                    "bg-amber-100 text-amber-700"
                  }`}>{unit.status}</span>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="amenities">
          <div className="bg-card rounded-2xl p-5 shadow-card animate-fade-in">
            <h2 className="font-semibold mb-4">Amenities</h2>
            <div className="space-y-2">
              {amenities.map((a) => (
                <div key={a.id} className="flex items-center justify-between p-3 bg-muted rounded-xl">
                  <div>
                    <div className="font-medium text-sm">{a.name}</div>
                    <div className="text-xs text-muted-foreground">Capacity: {a.capacity} · KES {a.pricePerHour}/hr</div>
                  </div>
                  <span className={`text-xs font-medium px-3 py-1 rounded-full ${a.available ? "bg-emerald-100 text-emerald-700" : "bg-destructive/10 text-destructive"}`}>
                    {a.available ? "Available" : "Unavailable"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="voting">
          <div className="bg-card rounded-2xl p-5 shadow-card animate-fade-in">
            <h2 className="font-semibold mb-4">Governance & Voting</h2>
            <VotingSection />
          </div>
        </TabsContent>

        <TabsContent value="finances">
          <div className="bg-card rounded-2xl p-5 shadow-card animate-fade-in">
            <h2 className="font-semibold mb-4">Financial Overview</h2>
            <FinesPayments userId="c1" />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
