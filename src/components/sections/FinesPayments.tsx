import { AlertTriangle, CreditCard, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fines, payments } from "@/data/mock";
import { toast } from "sonner";

// TODO: integrate Supabase payments

interface Props {
  userId: string;
}

export default function FinesPayments({ userId }: Props) {
  const myFines = fines.filter((f) => f.userId === userId);
  const myPayments = payments.filter((p) => p.userId === userId);

  const handlePay = (id: string) => {
    // TODO: integrate Supabase payments
    toast.success("Payment initiated", { description: `Processing ${id}` });
  };

  return (
    <Tabs defaultValue="fines" className="w-full">
      <TabsList className="w-full">
        <TabsTrigger value="fines" className="flex-1">Fines</TabsTrigger>
        <TabsTrigger value="payments" className="flex-1">Payments</TabsTrigger>
      </TabsList>

      <TabsContent value="fines" className="space-y-3 mt-4">
        {myFines.length === 0 && (
          <div className="text-center py-8 text-muted-foreground text-sm">No fines</div>
        )}
        {myFines.map((fine) => (
          <div key={fine.id} className={`flex items-center justify-between p-4 rounded-xl ${fine.status === "unpaid" ? "bg-destructive/5 border border-destructive/20" : "bg-muted"}`}>
            <div className="flex items-center gap-3 min-w-0">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${fine.status === "unpaid" ? "bg-destructive/10" : "bg-muted"}`}>
                <AlertTriangle className={`w-4 h-4 ${fine.status === "unpaid" ? "text-destructive" : "text-muted-foreground"}`} />
              </div>
              <div className="min-w-0">
                <div className="font-medium text-sm truncate">{fine.reason}</div>
                <div className="text-xs text-muted-foreground">{fine.date}</div>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <div className="text-right">
                <div className="font-bold text-sm">KES {fine.amount}</div>
                <span className={`text-xs font-medium ${fine.status === "paid" ? "text-emerald-600" : "text-destructive"}`}>
                  {fine.status}
                </span>
              </div>
              {fine.status === "unpaid" && (
                <Button size="sm" onClick={() => handlePay(fine.id)} className="gradient-primary text-primary-foreground border-0 rounded-lg h-8">
                  <CreditCard className="w-3.5 h-3.5 mr-1" /> Pay
                </Button>
              )}
            </div>
          </div>
        ))}
      </TabsContent>

      <TabsContent value="payments" className="space-y-3 mt-4">
        {myPayments.length === 0 && (
          <div className="text-center py-8 text-muted-foreground text-sm">No payments</div>
        )}
        {myPayments.map((payment) => (
          <div key={payment.id} className="flex items-center justify-between p-4 bg-muted rounded-xl">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Receipt className="w-4 h-4 text-primary" />
              </div>
              <div className="min-w-0">
                <div className="font-medium text-sm truncate">{payment.description}</div>
                <div className="text-xs text-muted-foreground">{payment.type} · {payment.date}</div>
              </div>
            </div>
            <div className="font-bold text-sm shrink-0">KES {payment.amount}</div>
          </div>
        ))}
      </TabsContent>
    </Tabs>
  );
}
