import { Building2, CheckCircle2, Factory, HardHat, ShieldCheck } from "lucide-react";

export default function About() {
  const industries = [
    "Paper Mills", 
    "Sugar Mills", 
    "Steel Plants", 
    "Cement Industries", 
    "Infrastructure", 
    "Heavy Machine Manufacturing"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-foreground text-background py-16 md:py-24 border-b-4 border-primary">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-4">About Us</h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            Building the backbone of India's industry for over four decades.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-12">
            <section>
              <h2 className="text-3xl font-bold uppercase tracking-tight mb-6 flex items-center gap-3">
                <Factory className="w-8 h-8 text-primary" />
                Our History
              </h2>
              <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground">
                <p className="text-lg leading-relaxed">
                  Founded over 40 years ago, M/S R.R. ERECTORS began with a clear mission: to provide unparalleled structural erection and dismantling services to India's growing industrial sector.
                </p>
                <p className="text-lg leading-relaxed mt-4">
                  What started as a small local operation has grown into a heavy-machinery powerhouse. We have successfully completed complex installations for turbines, bridges, PEB structures, boiler tanks, and transformers across the country. Our deep expertise allows us to handle capacities up to 150 tons manually using advanced Winch Machines and Derricks.
                </p>
                <p className="text-lg leading-relaxed mt-4 font-bold text-foreground">
                  "Built to last. Engineered to perfection. Executed with absolute safety."
                </p>
              </div>
            </section>

            <section className="border-t border-border pt-12">
              <h2 className="text-3xl font-bold uppercase tracking-tight mb-6 flex items-center gap-3">
                <ShieldCheck className="w-8 h-8 text-primary" />
                Industries We Serve
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {industries.map((ind, i) => (
                  <div key={i} className="flex items-center gap-3 bg-card p-4 border border-border shadow-sm">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                    <span className="font-bold uppercase tracking-wide">{ind}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-card border border-border shadow-md p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
              <h3 className="text-xl font-bold uppercase mb-6 flex items-center gap-2">
                <Building2 className="w-6 h-6 text-primary" />
                Company Details
              </h3>
              
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1 uppercase tracking-wider text-xs font-bold">Company Name</p>
                  <p className="font-bold text-lg">M/S R.R. ERECTORS</p>
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-muted-foreground mb-1 uppercase tracking-wider text-xs font-bold">GSTN Number</p>
                  <p className="font-mono text-base font-bold bg-muted p-2 rounded">09AOLPA2418P1ZO</p>
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-muted-foreground mb-1 uppercase tracking-wider text-xs font-bold">Experience</p>
                  <p className="font-bold text-base text-primary">40+ Years</p>
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-muted-foreground mb-1 uppercase tracking-wider text-xs font-bold">Lifting Capacity</p>
                  <p className="font-bold text-base">Up to 150 Tons (Manual/Winch)</p>
                </div>
              </div>
            </div>

            <div className="bg-foreground text-background p-8 relative overflow-hidden">
              <h3 className="text-xl font-bold uppercase mb-6 flex items-center gap-2">
                <HardHat className="w-6 h-6 text-primary" />
                Leadership
              </h3>
              <div className="space-y-6">
                <div>
                  <p className="font-bold text-lg text-primary">Nawazish Siddiqui</p>
                  <p className="text-sm text-gray-400 mt-1">Director / Operations Head</p>
                  <a href="tel:+919634119193" className="block mt-2 font-mono hover:text-primary transition-colors">+91 9634119193</a>
                </div>
                <div className="border-t border-gray-700 pt-6">
                  <p className="font-bold text-lg text-primary">Rashid Ali</p>
                  <p className="text-sm text-gray-400 mt-1">Technical Director</p>
                  <a href="tel:+919411068202" className="block mt-2 font-mono hover:text-primary transition-colors">+91 9411068202</a>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
