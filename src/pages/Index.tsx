import { Link } from "react-router-dom";
import { Search, MapPin, Calendar, Users, ArrowRight, Star, Shield, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ListingCard from "@/components/cards/ListingCard";
import AmenityCard from "@/components/cards/AmenityCard";
import { listings, amenities } from "@/data/mock";
import heroImg from "@/assets/hero-apartment.jpg";

export default function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[85vh] md:min-h-[70vh] flex items-end md:items-center">
        <img src={heroImg} alt="Azure Living" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-foreground/10" />
        <div className="relative z-10 container pb-24 md:pb-0 md:py-20">
          <div className="max-w-xl animate-slide-up">
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary-foreground leading-tight">
              Premium Living,<br />Reimagined
            </h1>
            <p className="mt-4 text-primary-foreground/80 text-base md:text-lg">
              Discover luxury apartments and world-class amenities. Your perfect stay starts here.
            </p>
          </div>

          {/* Search bar */}
          <div className="mt-8 bg-card/95 backdrop-blur-xl rounded-2xl p-4 md:p-6 shadow-elevated max-w-2xl animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Location" className="pl-10 bg-muted border-0 h-12" />
              </div>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input type="date" className="pl-10 bg-muted border-0 h-12" />
              </div>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input type="number" placeholder="Guests" min={1} className="pl-10 bg-muted border-0 h-12" />
              </div>
              <Button className="h-12 gradient-primary text-primary-foreground border-0 rounded-xl">
                <Search className="w-4 h-4 mr-2" /> Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="container py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold">Available Units</h2>
            <p className="text-muted-foreground text-sm mt-1">Handpicked luxury stays</p>
          </div>
          <Link to="/explore" className="text-sm font-medium text-primary flex items-center gap-1 hover:gap-2 transition-all">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {listings.map((l, i) => (
            <div key={l.id} className="animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
              <ListingCard listing={l} />
            </div>
          ))}
        </div>
      </section>

      {/* Amenities */}
      <section className="gradient-surface py-16">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Premium Amenities</h2>
              <p className="text-muted-foreground text-sm mt-1">Exclusive facilities for residents & guests</p>
            </div>
            <Link to="/amenities" className="text-sm font-medium text-primary flex items-center gap-1 hover:gap-2 transition-all">
              Explore <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {amenities.map((a, i) => (
              <div key={a.id} className="animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                <AmenityCard amenity={a} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust section */}
      <section className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Star, title: "Premium Quality", desc: "Every unit is curated for excellence and comfort." },
            { icon: Shield, title: "Secure & Trusted", desc: "Verified properties with secure payment processing." },
            { icon: Headphones, title: "24/7 Support", desc: "Round-the-clock assistance for all your needs." },
          ].map((item) => (
            <div key={item.title} className="text-center p-6">
              <div className="w-14 h-14 rounded-2xl gradient-accent flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-7 h-7 text-accent-foreground" />
              </div>
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-muted-foreground text-sm mt-2">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container text-center text-sm text-muted-foreground">
          © 2026 Azure Living. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
