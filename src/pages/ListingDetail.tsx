import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star, Users, BedDouble, Bath, MapPin, Wifi, Car, Dumbbell, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { listings } from "@/data/mock";
import { toast } from "sonner";

const amenityIcons: Record<string, typeof Wifi> = {
  WiFi: Wifi, Parking: Car, Gym: Dumbbell, "Pool Access": Waves,
};

export default function ListingDetail() {
  const { id } = useParams();
  const listing = listings.find((l) => l.id === id);

  if (!listing) {
    return (
      <div className="container py-20 text-center">
        <p className="text-muted-foreground">Listing not found</p>
        <Link to="/explore" className="text-primary text-sm mt-2 inline-block">Back to explore</Link>
      </div>
    );
  }

  const handleBook = () => {
    // TODO: connect to backend (Supabase)
    toast.success("Booking request submitted!", { description: "We'll confirm your reservation shortly." });
  };

  return (
    <div className="pb-24 md:pb-8">
      {/* Image gallery */}
      <div className="relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-1 max-h-[50vh] overflow-hidden">
          {listing.images.map((img, i) => (
            <img key={i} src={img} alt={listing.title} className="w-full h-full object-cover" loading={i === 0 ? undefined : "lazy"} />
          ))}
        </div>
        <Link to="/explore" className="absolute top-4 left-4 w-10 h-10 bg-card/90 backdrop-blur-sm rounded-full flex items-center justify-center">
          <ArrowLeft className="w-5 h-5" />
        </Link>
      </div>

      <div className="container mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Details */}
          <div className="lg:col-span-2">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-bold">{listing.title}</h1>
                <div className="flex items-center gap-2 mt-2 text-muted-foreground text-sm">
                  <MapPin className="w-4 h-4" /> Azure Residences
                </div>
              </div>
              <div className="flex items-center gap-1 bg-primary/10 rounded-full px-3 py-1">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="font-semibold text-sm">{listing.rating}</span>
                <span className="text-xs text-muted-foreground">({listing.reviewCount})</span>
              </div>
            </div>

            <div className="flex gap-6 mt-6 py-4 border-y border-border">
              <div className="flex items-center gap-2 text-sm"><Users className="w-4 h-4 text-primary" />{listing.guests} guests</div>
              <div className="flex items-center gap-2 text-sm"><BedDouble className="w-4 h-4 text-primary" />{listing.bedrooms} bedrooms</div>
              <div className="flex items-center gap-2 text-sm"><Bath className="w-4 h-4 text-primary" />{listing.bathrooms} bathrooms</div>
            </div>

            <div className="mt-6">
              <h2 className="font-semibold text-lg mb-3">About this place</h2>
              <p className="text-muted-foreground leading-relaxed">{listing.description}</p>
            </div>

            <div className="mt-6">
              <h2 className="font-semibold text-lg mb-3">Amenities</h2>
              <div className="grid grid-cols-2 gap-3">
                {listing.amenities.map((a) => {
                  const Icon = amenityIcons[a] || Wifi;
                  return (
                    <div key={a} className="flex items-center gap-3 p-3 rounded-xl bg-muted">
                      <Icon className="w-5 h-5 text-primary" />
                      <span className="text-sm">{a}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Booking card */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-2xl p-6 shadow-elevated sticky top-24">
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-3xl font-bold text-primary">KES {listing.pricePerNight}</span>
                <span className="text-muted-foreground">/ night</span>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-muted-foreground">CHECK-IN</label>
                  <Input type="date" className="mt-1 bg-muted border-0 h-12 rounded-xl" />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground">CHECK-OUT</label>
                  <Input type="date" className="mt-1 bg-muted border-0 h-12 rounded-xl" />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground">GUESTS</label>
                  <Input type="number" min={1} max={listing.guests} defaultValue={1} className="mt-1 bg-muted border-0 h-12 rounded-xl" />
                </div>
              </div>

              <Button onClick={handleBook} className="w-full mt-6 h-12 gradient-primary text-primary-foreground border-0 rounded-xl text-base font-semibold">
                Book Now
              </Button>

              <p className="text-center text-xs text-muted-foreground mt-3">You won't be charged yet</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
