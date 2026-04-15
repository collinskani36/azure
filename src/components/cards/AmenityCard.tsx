import { Link } from "react-router-dom";
import { Users } from "lucide-react";
import { Amenity } from "@/data/mock";

export default function AmenityCard({ amenity }: { amenity: Amenity }) {
  return (
    <Link to={`/amenities#${amenity.id}`} className="group block">
      <div className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1">
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={amenity.image}
            alt={amenity.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
          <div className="absolute bottom-3 left-4 right-4">
            <h3 className="font-bold text-primary-foreground text-lg">{amenity.name}</h3>
            <div className="flex items-center gap-1 text-primary-foreground/80 text-xs mt-1">
              <Users className="w-3.5 h-3.5" />
              <span>Up to {amenity.capacity}</span>
            </div>
          </div>
        </div>
        <div className="p-4">
          <p className="text-sm text-muted-foreground line-clamp-2">{amenity.description}</p>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-lg font-bold text-primary">KES {amenity.pricePerHour}</span>
            <span className="text-xs text-muted-foreground">/ hour</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
