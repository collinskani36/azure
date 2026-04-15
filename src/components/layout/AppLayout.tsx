import { ReactNode } from "react";
import Navbar from "./Navbar";
import BottomNav from "./BottomNav";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16 pb-20 md:pb-0">{children}</main>
      <BottomNav />
    </div>
  );
}
