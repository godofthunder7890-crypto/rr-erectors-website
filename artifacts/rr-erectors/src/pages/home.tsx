import { Link } from "wouter";
import { ArrowRight, Building2, ChevronRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/hero-bg.png')" }}
        />
        <div className="container relative z-20 mx-auto px-4 md:px-6 text-center text-white">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 uppercase drop-shadow-lg">
            40+ Years of Excellence in <br className="hidden md:block" />
            <span className="text-primary">Heavy Erection & Dismantling</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto mb-10 leading-relaxed">
            M/S R.R. ERECTORS has been lifting, erecting, and dismantling everything from EOT cranes to industrial chimneys. Built to last. Precision guaranteed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/services">
              <Button size="lg" className="text-lg px-8 py-6 uppercase font-bold w-full sm:w-auto shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                Explore Services
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 uppercase font-bold w-full sm:w-auto bg-transparent text-white border-white hover:bg-white hover:text-black transition-all">
                Get a Quote
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Stats Bar */}
        <div className="absolute bottom-0 left-0 right-0 z-20 bg-foreground/95 border-t-4 border-primary">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/20">
              <div className="py-6 px-4 text-center">
                <p className="text-4xl font-black text-primary mb-1">40+</p>
                <p className="text-sm text-gray-400 uppercase tracking-wider font-bold">Years Experience</p>
              </div>
              <div className="py-6 px-4 text-center">
                <p className="text-4xl font-black text-primary mb-1">150 Tons</p>
                <p className="text-sm text-gray-400 uppercase tracking-wider font-bold">Lifting Capacity</p>
              </div>
              <div className="py-6 px-4 text-center">
                <p className="text-4xl font-black text-primary mb-1">5000+</p>
                <p className="text-sm text-gray-400 uppercase tracking-wider font-bold">Tons Erected</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-border pb-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-4 text-foreground">Our Core Capabilities</h2>
              <p className="text-muted-foreground">Specialized heavy industrial services executed with precision and safety.</p>
            </div>
            <Link href="/services" className="mt-4 md:mt-0 flex items-center gap-2 text-primary font-bold hover:underline uppercase tracking-wider group">
              View All Services <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "EOT Cranes", image: "/service-eot.png" },
              { title: "Industrial Chimneys", image: "/service-chimney.png" },
              { title: "Bridge Engineering", image: "/service-bridge.png" },
              { title: "PEB Structures", image: "/service-peb.png" },
            ].map((service, i) => (
              <Link key={i} href="/services" className="group relative h-80 overflow-hidden bg-card border border-border shadow-sm hover:shadow-md transition-all">
                <img src={service.image} alt={service.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <h3 className="text-xl font-bold text-white uppercase mb-2 group-hover:text-primary transition-colors">{service.title}</h3>
                  <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-300 overflow-hidden">
                    <p className="text-sm text-gray-300 mb-4">Professional erection and dismantling services tailored to industrial requirements.</p>
                    <span className="inline-flex items-center gap-2 text-primary font-bold text-sm uppercase">
                      Learn More <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-16 bg-muted border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-center text-sm font-bold uppercase tracking-widest text-muted-foreground mb-8">Trusted Vendor For</h2>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70">
            {["Cranex Limited", "Dhiraj Cranes", "Century Cranes", "S Crane", "Automech Industries"].map((client, i) => (
              <div key={i} className="flex items-center gap-2 text-foreground font-bold text-lg md:text-xl uppercase tracking-wider grayscale hover:grayscale-0 transition-all">
                <Building2 className="w-6 h-6 text-primary" />
                <span>{client}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-foreground text-background">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight mb-6">Ready for your next heavy lift?</h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10">
            Contact us today for a consultation. Our team is ready to deploy to your site with the right equipment and expertise.
          </p>
          <Link href="/contact">
            <Button size="lg" className="text-lg px-10 py-6 uppercase font-bold shadow-xl hover:scale-105 transition-transform">
              Contact M/S R.R. ERECTORS
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
