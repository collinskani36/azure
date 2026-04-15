import { Link } from "react-router-dom";
import { Star, Users, BedDouble } from "lucide-react";
import { Listing } from "@/data/mock";

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link to={`/listing/${listing.id}`} className="group block">
      <div className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={listing.image}
            alt={listing.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span className="text-xs font-semibold">{listing.rating}</span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{listing.title}</h3>
          <div className="flex items-center gap-3 mt-2 text-muted-foreground text-xs">
            <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{listing.guests} guests</span>
            <span className="flex items-center gap-1"><BedDouble className="w-3.5 h-3.5" />{listing.bedrooms} bed</span>
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-lg font-bold text-primary">KES {listing.pricePerNight}</span>
            <span className="text-xs text-muted-foreground">/ night</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
