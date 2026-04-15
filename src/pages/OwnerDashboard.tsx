import { Building, DollarSign, History, TrendingUp } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";
import { units, bills } from "@/data/mock";
import OwnerDocuments from "@/components/sections/OwnerDocuments";
import VotingSection from "@/components/sections/VotingSection";
import FinesPayments from "@/components/sections/FinesPayments";

export default function OwnerDashboard() {
  const { user } = useAuth();

  // TODO: connect to backend (Supabase)
  const myUnits = units.filter((u) => u.ownerId === "o1");
  const totalCharges = bills.filter((b) => myUnits.some((u) => u.id === b.unitId)).reduce((s, b) => s + b.amount, 0);

  return (
    <div className="container py-6 max-w-2xl">
      <h1 className="text-2xl font-bold mb-1">Welcome, {user?.name}</h1>
      <p className="text-muted-foreground text-sm mb-6">Owner Dashboard</p>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full mb-6 flex">
          <TabsTrigger value="overview" className="flex-1 text-xs">Overview</TabsTrigger>
          <TabsTrigger value="units" className="flex-1 text-xs">My Units</TabsTrigger>
          <TabsTrigger value="documents" className="flex-1 text-xs">Documents</TabsTrigger>
          <TabsTrigger value="voting" className="flex-1 text-xs">Voting</TabsTrigger>
          <TabsTrigger value="finances" className="flex-1 text-xs">Finances</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {[
              { icon: Building, label: "Units Owned", value: myUnits.length, color: "gradient-primary" },
              { icon: DollarSign, label: "Total Charges", value: `KES {50000}`, color: "gradient-accent" },
            ].map((s) => (
              <div key={s.label} className="bg-card rounded-2xl p-5 shadow-card animate-fade-in">
                <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center mb-3`}>
                  <s.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="text-2xl font-bold">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Payment history */}
          <div className="bg-card rounded-2xl p-5 shadow-card animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <div className="flex items-center gap-2 mb-4">
              <History className="w-5 h-5 text-muted-foreground" />
              <h2 className="font-semibold">Payment History</h2>
            </div>
            <div className="text-center py-8 text-muted-foreground text-sm">
              <TrendingUp className="w-8 h-8 mx-auto mb-2 text-muted-foreground/50" />
              Payment history will appear here
            </div>
          </div>
        </TabsContent>

        <TabsContent value="units">
          <div className="bg-card rounded-2xl p-5 shadow-card animate-fade-in">
            <h2 className="font-semibold mb-4">My Properties</h2>
            <div className="space-y-3">
              {myUnits.map((unit) => (
                <div key={unit.id} className="flex items-center justify-between p-4 bg-muted rounded-xl">
                  <div>
                    <div className="font-medium">{unit.name}</div>
                    <div className="text-xs text-muted-foreground">Floor {unit.floor} · {unit.bedrooms}BR · {unit.area} sqft</div>
                  </div>
                  <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                    unit.status === "occupied" ? "bg-emerald-100 text-emerald-700" :
                    unit.status === "vacant" ? "bg-primary/10 text-primary" :
                    "bg-amber-100 text-amber-700"
                  }`}>
                    {unit.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="documents">
          <div className="bg-card rounded-2xl p-5 shadow-card animate-fade-in">
            <h2 className="font-semibold mb-4">Ownership Documents</h2>
            <OwnerDocuments ownerId="o1" />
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
            <h2 className="font-semibold mb-4">Fines & Payments</h2>
            <FinesPayments userId="o1" />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
