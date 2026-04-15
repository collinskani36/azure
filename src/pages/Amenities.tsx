import { useState } from "react";
import { Calendar, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { amenities } from "@/data/mock";
import { toast } from "sonner";

export default function Amenities() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // TODO: connect to backend (Supabase)
  const handleReserve = () => {
    toast.success("Reservation submitted!", { description: "We'll confirm your booking shortly." });
    setSelectedId(null);
  };

  return (
    <div className="container py-6">
      <h1 className="text-2xl font-bold mb-1">Amenities</h1>
      <p className="text-muted-foreground text-sm mb-6">Book our premium shared facilities</p>

      <div className="space-y-6">
        {amenities.map((amenity, i) => (
          <div key={amenity.id} id={amenity.id} className="bg-card rounded-2xl overflow-hidden shadow-card animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="aspect-[16/9] md:aspect-[21/9] overflow-hidden">
              <img src={amenity.image} alt={amenity.name} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div className="p-5 md:p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-bold">{amenity.name}</h2>
                  <p className="text-muted-foreground text-sm mt-1">{amenity.description}</p>
                </div>
                <div className="text-right shrink-0 ml-4">
                  <div className="text-2xl font-bold text-primary">KES {amenity.pricePerHour}</div>
                  <div className="text-xs text-muted-foreground">per hour</div>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Users className="w-4 h-4" /> Capacity: {amenity.capacity}</span>
                <span className="flex items-center gap-1 text-emerald-600 font-medium">● Available</span>
              </div>

              {selectedId === amenity.id ? (
                <div className="mt-4 p-4 bg-muted rounded-xl space-y-3 animate-scale-in">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-muted-foreground">DATE</label>
                      <div className="relative mt-1">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input type="date" className="pl-10 bg-card border-0 h-11 rounded-lg" />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted-foreground">DURATION</label>
                      <div className="relative mt-1">
                        <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input type="number" min={1} defaultValue={2} className="pl-10 bg-card border-0 h-11 rounded-lg" placeholder="Hours" />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleReserve} className="flex-1 gradient-primary text-primary-foreground border-0 rounded-xl h-11">
                      Reserve
                    </Button>
                    <Button variant="outline" onClick={() => setSelectedId(null)} className="rounded-xl h-11">
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <Button onClick={() => setSelectedId(amenity.id)} className="mt-4 gradient-accent text-accent-foreground border-0 rounded-xl h-11">
                  Book This Amenity
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
