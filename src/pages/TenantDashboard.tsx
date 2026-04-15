import { Home, Receipt, CreditCard, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";
import { units, bills } from "@/data/mock";
import { toast } from "sonner";
import FinesPayments from "@/components/sections/FinesPayments";

export default function TenantDashboard() {
  const { user } = useAuth();

  // TODO: connect to backend (Supabase) - get tenant's actual unit
  const myUnit = units.find((u) => u.tenantId === "t1");
  const myBills = bills.filter((b) => b.unitId === myUnit?.id);

  const handlePay = (billId: string) => {
    // TODO: connect to backend (Supabase)
    toast.success("Payment initiated", { description: `Processing bill ${billId}` });
  };

  return (
    <div className="container py-6 max-w-2xl">
      <h1 className="text-2xl font-bold mb-1">Welcome, {user?.name}</h1>
      <p className="text-muted-foreground text-sm mb-6">Tenant Dashboard</p>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full mb-6 flex">
          <TabsTrigger value="overview" className="flex-1 text-xs">Overview</TabsTrigger>
          <TabsTrigger value="bills" className="flex-1 text-xs">Bills</TabsTrigger>
          <TabsTrigger value="finances" className="flex-1 text-xs">Fines & Payments</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          {/* Unit */}
          <div className="bg-card rounded-2xl p-5 shadow-card animate-fade-in">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <Home className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <div className="font-semibold">Your Unit</div>
                <div className="text-sm text-muted-foreground">{myUnit?.name || "Not assigned"}</div>
              </div>
            </div>
            {myUnit && (
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Floor", value: myUnit.floor },
                  { label: "Bedrooms", value: myUnit.bedrooms },
                  { label: "Area", value: `${myUnit.area} sqft` },
                ].map((s) => (
                  <div key={s.label} className="bg-muted rounded-xl p-3 text-center">
                    <div className="text-lg font-bold text-primary">{s.value}</div>
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="bills">
          <div className="bg-card rounded-2xl p-5 shadow-card animate-fade-in">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                <Receipt className="w-5 h-5 text-accent" />
              </div>
              <div className="font-semibold">Bills & Payments</div>
            </div>
            <div className="space-y-3">
              {myBills.map((bill) => (
                <div key={bill.id} className="flex items-center justify-between p-4 bg-muted rounded-xl">
                  <div>
                    <div className="font-medium text-sm">{bill.description}</div>
                    <div className="text-xs text-muted-foreground">Due: {bill.dueDate}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="font-bold">KES {bill.amount}</div>
                      <span className={`text-xs font-medium ${
                        bill.status === "paid" ? "text-emerald-600" : bill.status === "overdue" ? "text-destructive" : "text-amber-600"
                      }`}>
                        {bill.status}
                      </span>
                    </div>
                    {bill.status !== "paid" && (
                      <Button size="sm" onClick={() => handlePay(bill.id)} className="gradient-primary text-primary-foreground border-0 rounded-lg h-9">
                        <CreditCard className="w-4 h-4 mr-1" /> Pay
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="finances">
          <div className="bg-card rounded-2xl p-5 shadow-card animate-fade-in">
            <h2 className="font-semibold mb-4">Fines & Payments</h2>
            <FinesPayments userId="t1" />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
