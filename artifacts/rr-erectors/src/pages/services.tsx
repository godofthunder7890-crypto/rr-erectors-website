import { useState } from "react";
import { useListServices } from "@workspace/api-client-react";
import { Wrench, ArrowRight, Activity, Construction } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Services() {
  const { data: services, isLoading } = useListServices();

  // Fallback map for local icons since the API stores strings
  const getIcon = (iconStr: string) => {
    switch (iconStr) {
      case "wrench": return <Wrench className="w-8 h-8" />;
      case "construction": return <Construction className="w-8 h-8" />;
      default: return <Activity className="w-8 h-8" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-foreground text-background py-16 md:py-24 border-b-4 border-primary">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-4">Our Services</h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            Precision engineering, structural erection, and heavy lifting solutions.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1,2,3,4].map(i => (
              <div key={i} className="h-80 bg-muted animate-pulse rounded border border-border" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {services?.map((service) => (
              <div key={service.id} className="group bg-card border border-border shadow-sm flex flex-col sm:flex-row overflow-hidden hover:shadow-md transition-shadow">
                <div className="sm:w-2/5 relative min-h-[200px] bg-muted">
                  {/* Using placeholder images based on category since API doesn't have an image field for services */}
                  <div className="absolute inset-0 bg-foreground/20 group-hover:bg-transparent transition-colors z-10" />
                  <img 
                    src={`/service-${service.slug.includes('eot') ? 'eot' : service.slug.includes('chimney') ? 'chimney' : service.slug.includes('bridge') ? 'bridge' : 'peb'}.png`} 
                    alt={service.title}
                    className="absolute inset-0 w-full h-full object-cover"
                    onError={(e) => { e.currentTarget.src = "/hero-bg.png" }}
                  />
                </div>
                <div className="p-6 sm:w-3/5 flex flex-col justify-between">
                  <div>
                    <div className="text-primary mb-4">
                      {getIcon(service.icon)}
                    </div>
                    <h3 className="text-2xl font-bold uppercase tracking-tight mb-3 text-foreground">{service.title}</h3>
                    <p className="text-muted-foreground mb-6 line-clamp-3">
                      {service.shortDesc}
                    </p>
                  </div>
                  <div className="mt-auto border-t border-border pt-4 flex justify-between items-center">
                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{service.category}</span>
                    <Link href={`/contact?service=${service.slug}`}>
                      <Button variant="ghost" size="sm" className="font-bold text-primary hover:text-primary hover:bg-primary/10">
                        Inquire Now <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
            
            {(!services || services.length === 0) && (
              <div className="col-span-full text-center py-20 bg-muted/50 border border-border">
                <p className="text-lg text-muted-foreground">No services found. Please check back later.</p>
              </div>
            )}
          </div>
        )}
        
        <div className="mt-20 bg-primary text-primary-foreground p-8 md:p-12 text-center rounded-none shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-16 bg-white/10 rotate-45 transform translate-x-1/2 -translate-y-1/2" />
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-4 relative z-10">Need a custom solution?</h2>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto relative z-10">
            With 40+ years of experience, we can handle specialized erection and dismantling projects of any scale.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="font-bold uppercase tracking-widest px-8">
              Discuss Your Project
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
