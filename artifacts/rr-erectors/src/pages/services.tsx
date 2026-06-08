import { motion } from "framer-motion";
import { useListServices } from "@workspace/api-client-react";
import { Wrench, ArrowRight, Activity, Construction, Settings, Building, Factory } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { fadeUp, fadeLeft, scaleIn, staggerContainer, viewportOnce } from "@/lib/animations";

export default function Services() {
  const { data: services, isLoading } = useListServices();

  const getIcon = (iconStr: string) => {
    const cls = "w-8 h-8";
    switch (iconStr) {
      case "wrench": return <Wrench className={cls} />;
      case "construction": return <Construction className={cls} />;
      case "settings": return <Settings className={cls} />;
      case "building": return <Building className={cls} />;
      case "bridge": return <Factory className={cls} />;
      case "factory": return <Factory className={cls} />;
      case "crane": return <Activity className={cls} />;
      default: return <Activity className={cls} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">

      {/* Header */}
      <div className="bg-foreground text-background py-16 md:py-24 border-b-4 border-primary overflow-hidden relative">
        <motion.div
          className="absolute right-0 bottom-0 w-64 h-64 bg-primary/5 rounded-full translate-y-1/3 translate-x-1/4"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <div className="container mx-auto px-4 md:px-6 relative">
          <motion.p variants={fadeUp} initial="hidden" animate="visible" className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
            What We Do
          </motion.p>
          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }} className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-4">
            Our Services
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.2 }} className="text-lg md:text-xl text-gray-400 max-w-3xl">
            Precision engineering, structural erection, and heavy lifting solutions for every industrial need.
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        {isLoading ? (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
          >
            {[1, 2, 3, 4].map(i => (
              <motion.div key={i} variants={scaleIn} className="h-64 md:h-72 bg-muted animate-pulse border border-border" />
            ))}
          </motion.div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8"
          >
            {services?.map((service, i) => (
              <motion.div
                key={service.id}
                variants={fadeUp}
                className="group bg-card border border-border shadow-sm flex flex-col sm:flex-row overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all duration-300"
              >
                <div className="sm:w-2/5 relative min-h-[200px] sm:min-h-0 bg-muted overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-foreground/10 group-hover:bg-transparent transition-colors z-10"
                  />
                  <img
                    src={`/service-${service.slug.includes('eot') ? 'eot' : service.slug.includes('chimney') ? 'chimney' : service.slug.includes('bridge') ? 'bridge' : 'peb'}.png`}
                    alt={service.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => { e.currentTarget.src = "/hero-bg.png"; }}
                  />
                </div>
                <div className="p-5 md:p-6 sm:w-3/5 flex flex-col justify-between">
                  <div>
                    <motion.div
                      className="text-primary mb-3"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      {getIcon(service.icon)}
                    </motion.div>
                    <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tight mb-2 text-foreground group-hover:text-primary transition-colors">{service.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>
                  <div className="mt-auto border-t border-border pt-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest bg-muted px-2 py-1 self-start">{service.category}</span>
                    <Link href={`/contact`}>
                      <Button variant="ghost" size="sm" className="font-bold text-primary hover:text-primary hover:bg-primary/10 px-3 w-full sm:w-auto">
                        Inquire Now <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}

            {(!services || services.length === 0) && (
              <div className="col-span-full text-center py-20 bg-muted/50 border border-border">
                <p className="text-lg text-muted-foreground">No services found. Please check back later.</p>
              </div>
            )}
          </motion.div>
        )}

        {/* Detailed Service Breakdown */}
        {services && services.length > 0 && (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-16 md:mt-20 space-y-1"
          >
            <motion.h2 variants={fadeLeft} className="text-2xl md:text-3xl font-bold uppercase tracking-tight mb-8 text-foreground">
              Service Details
            </motion.h2>
            {services.map((service, i) => (
              <motion.details
                key={service.id}
                variants={fadeUp}
                className="group border border-border bg-card overflow-hidden"
              >
                <summary className="flex items-center justify-between p-5 md:p-6 cursor-pointer list-none hover:bg-muted/40 transition-colors">
                  <div className="flex items-center gap-4">
                    <span className="text-primary">{getIcon(service.icon)}</span>
                    <div>
                      <h3 className="font-bold uppercase tracking-tight text-base md:text-lg">{service.title}</h3>
                      <span className="text-xs text-muted-foreground uppercase tracking-widest">{service.category}</span>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-primary shrink-0 group-open:rotate-90 transition-transform duration-300" />
                </summary>
                <div className="px-5 md:px-6 pb-6 border-t border-border pt-5 bg-muted/20">
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{service.detailedBody || service.shortDesc}</p>
                </div>
              </motion.details>
            ))}
          </motion.div>
        )}

        {/* CTA Box */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 md:mt-20 bg-primary text-primary-foreground p-8 md:p-12 text-center relative overflow-hidden"
        >
          <motion.div
            className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <h2 className="text-2xl md:text-4xl font-black uppercase mb-4 relative z-10">Need a custom solution?</h2>
          <p className="text-base md:text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto relative z-10">
            With 40+ years of experience, we can handle specialized erection and dismantling projects of any scale.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="font-bold uppercase tracking-widest px-8 hover:scale-105 transition-transform">
              Discuss Your Project
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
