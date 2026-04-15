import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import ListingCard from "@/components/cards/ListingCard";
import { listings } from "@/data/mock";

export default function Explore() {
  const [query, setQuery] = useState("");

  // TODO: connect to backend (Supabase) - replace with real search
  const filtered = listings.filter((l) =>
    l.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="container py-6">
      <h1 className="text-2xl font-bold mb-1">Explore</h1>
      <p className="text-muted-foreground text-sm mb-6">Find your perfect stay</p>

      <div className="flex gap-2 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search listings..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10 bg-card border-border h-12 rounded-xl"
          />
        </div>
        <button className="w-12 h-12 bg-card border border-border rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
          <SlidersHorizontal className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((l, i) => (
          <div key={l.id} className="animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
            <ListingCard listing={l} />
          </div>
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="text-center py-20 text-muted-foreground">No listings found</div>
      )}
    </div>
  );
}
