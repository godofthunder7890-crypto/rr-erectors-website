import { useRef, useState } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Building2, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeUp, fadeIn, fadeLeft, fadeRight, staggerContainer, scaleIn, viewportOnce } from "@/lib/animations";
import { useCountUp } from "@/hooks/use-count-up";

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const count = useCountUp(value, 2200, inView);
  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      className="py-6 px-4 text-center"
    >
      <p className="text-4xl md:text-5xl font-black text-primary mb-1 tabular-nums">
        {count}{suffix}
      </p>
      <p className="text-xs text-gray-400 uppercase tracking-wider font-bold">{label}</p>
    </motion.div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">

      {/* ── Hero ── */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/hero-bg.png')" }}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-black/65 z-10" />

        <div className="container relative z-20 mx-auto px-4 md:px-6 text-center text-white">
          <motion.p
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-primary mb-4"
          >
            India's Trusted Heavy Erection Specialists
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.35 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6 uppercase leading-none drop-shadow-lg"
          >
            40+ Years of Excellence in <br className="hidden md:block" />
            <span className="text-primary">Heavy Erection &<br className="sm:hidden" /> Dismantling</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.5 }}
            className="text-base md:text-xl text-gray-200 max-w-3xl mx-auto mb-10 leading-relaxed px-2"
          >
            M/S R.R. ERECTORS has been lifting, erecting, and dismantling everything from EOT cranes to industrial chimneys for over four decades. Built to last. Precision guaranteed.
          </motion.p>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            transition={{ delayChildren: 0.65, staggerChildren: 0.15 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div variants={fadeUp}>
              <Link href="/services">
                <Button
                  size="lg"
                  className="text-base md:text-lg px-8 py-6 uppercase font-bold w-full sm:w-auto shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  Explore Services
                </Button>
              </Link>
            </motion.div>
            <motion.div variants={fadeUp}>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base md:text-lg px-8 py-6 uppercase font-bold w-full sm:w-auto bg-transparent text-white border-white hover:bg-white hover:text-black transition-all"
                >
                  Get a Quote
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <div className="absolute bottom-0 left-0 right-0 z-20 bg-foreground/95 border-t-4 border-primary">
          <div className="container mx-auto px-4">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              transition={{ delayChildren: 0.9, staggerChildren: 0.15 }}
              className="grid grid-cols-3 divide-x divide-white/20"
            >
              <StatCounter value={40} suffix="+" label="Years Experience" />
              <StatCounter value={150} suffix=" Tons" label="Lifting Capacity" />
              <StatCounter value={5000} suffix="+" label="Tons Erected" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Core Capabilities ── */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-12 border-b border-border pb-6 gap-4"
          >
            <motion.div variants={fadeLeft} className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-3 text-foreground">Our Core Capabilities</h2>
              <p className="text-muted-foreground text-sm md:text-base">Specialized heavy industrial services executed with precision and safety.</p>
            </motion.div>
            <motion.div variants={fadeRight}>
              <Link href="/services" className="flex items-center gap-2 text-primary font-bold hover:underline uppercase tracking-wider group text-sm">
                View All Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
          >
            {[
              { title: "EOT Cranes", image: "/service-eot.png" },
              { title: "Industrial Chimneys", image: "/service-chimney.png" },
              { title: "Bridge Engineering", image: "/service-bridge.png" },
              { title: "PEB Structures", image: "/service-peb.png" },
            ].map((service, i) => (
              <motion.div key={i} variants={scaleIn}>
                <Link href="/services" className="group relative flex h-72 md:h-80 overflow-hidden bg-card border border-border shadow-sm hover:shadow-lg transition-all duration-300 block">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />
                  <div className="absolute inset-0 p-5 flex flex-col justify-end">
                    <h3 className="text-lg md:text-xl font-bold text-white uppercase mb-2 group-hover:text-primary transition-colors">{service.title}</h3>
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      whileHover={{ height: "auto", opacity: 1 }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm text-gray-300 mb-3">Professional erection and dismantling services tailored to industrial requirements.</p>
                      <span className="inline-flex items-center gap-1 text-primary font-bold text-xs uppercase">
                        Learn More <ChevronRight className="w-3 h-3" />
                      </span>
                    </motion.div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-16 md:py-20 bg-muted/40 border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-center text-2xl md:text-3xl font-black uppercase tracking-tight mb-12 text-foreground"
          >
            Why Industry Leaders Choose <span className="text-primary">R.R. Erectors</span>
          </motion.h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              { num: "01", title: "40+ Years Experience", desc: "Four decades of on-site expertise across Paper Mills, Steel Plants, Sugar Mills, and infrastructure projects nationwide." },
              { num: "02", title: "150 Ton Manual Capacity", desc: "Winch Machines and Derricks rated up to 150 tons — no crane needed for complex erection sites with access restrictions." },
              { num: "03", title: "End-to-End Delivery", desc: "From site fabrication to commissioning, load testing, AMC contracts, and painting — we handle the full lifecycle." },
              { num: "04", title: "Expert Team", desc: "Certified climbers, welders, and fitters with decades of field experience working safely at extreme heights and loads." },
              { num: "05", title: "Multi-Sector Coverage", desc: "EOT Cranes, Chimneys, Bridges, Turbines, Transformers — one contractor for all heavy structural requirements." },
              { num: "06", title: "Trusted by Industry Giants", desc: "Preferred vendor for Cranex Limited, Dhiraj Cranes, Century Cranes, S Crane, and Automech Industries." },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="bg-card border border-border p-6 group hover:border-primary/40 transition-colors"
              >
                <p className="text-4xl font-black text-primary/20 group-hover:text-primary/40 transition-colors mb-3 leading-none">{item.num}</p>
                <h3 className="text-base font-bold uppercase tracking-tight mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Clients ── */}
      <section className="py-14 md:py-16 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <motion.h2
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-center text-xs font-bold uppercase tracking-widest text-muted-foreground mb-8"
          >
            Trusted Vendor For
          </motion.h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6"
          >
            {[
              { name: "Cranex Limited", loc: "Sahibabad" },
              { name: "Dhiraj Cranes", loc: "Ghaziabad" },
              { name: "Century Cranes", loc: "Faridabad" },
              { name: "S Crane", loc: "Maharashtra" },
              { name: "Automech Industries", loc: "Ghaziabad" },
            ].map((client, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                className="flex flex-col items-center gap-1.5 group bg-card border border-border p-4 hover:border-primary/40 transition-colors text-center"
              >
                <Building2 className="w-6 h-6 text-primary shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-foreground font-bold text-sm uppercase tracking-wide leading-tight group-hover:text-primary transition-colors">
                  {client.name}
                </span>
                <span className="text-xs text-muted-foreground">{client.loc}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Lead Form ── */}
      <section className="py-16 md:py-20 bg-muted/30 border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
          >
            <motion.div variants={fadeLeft}>
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Quick Inquiry</p>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-4">Need a Heavy Industrial Contractor?</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Whether it's an EOT crane installation, chimney erection, or bridge girder deployment — get in touch with our team for a prompt response.
              </p>
              <div className="space-y-3">
                {[
                  "Free project consultation",
                  "On-site assessment available",
                  "Response within 24 hours",
                  "Pan-India deployment",
                ].map((point, i) => (
                  <motion.div
                    key={i}
                    variants={fadeLeft}
                    className="flex items-center gap-3 text-sm"
                  >
                    <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                    <span className="text-foreground font-medium">{point}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div variants={fadeRight}>
              <QuickInquiryForm />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 md:py-24 bg-foreground text-background overflow-hidden relative">
        <motion.div
          className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-primary/10"
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        <motion.div
          className="absolute -left-10 -bottom-10 w-56 h-56 rounded-full bg-primary/8"
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 7, repeat: Infinity }}
        />
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight mb-6"
          >
            Ready for your next heavy lift?
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto mb-10"
          >
            Contact us today for a consultation. Our team is ready to deploy to your site with the right equipment and expertise.
          </motion.p>
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <Link href="/contact">
              <Button size="lg" className="text-base md:text-lg px-8 md:px-10 py-6 uppercase font-bold shadow-xl hover:scale-105 transition-transform">
                Contact M/S R.R. ERECTORS
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function QuickInquiryForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-card border border-border p-8 text-center"
      >
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold uppercase mb-2">Inquiry Sent</h3>
        <p className="text-muted-foreground text-sm">Our team will contact you within 24 hours.</p>
      </motion.div>
    );
  }

  return (
    <form
      className="bg-card border border-border p-6 md:p-8 space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        try {
          await fetch("/api/inquiries", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: fd.get("name"),
              phone: fd.get("phone"),
              email: fd.get("email"),
              projectType: fd.get("projectType") || "General",
              message: fd.get("message"),
            }),
          });
          setSent(true);
        } catch {
          setSent(true);
        }
      }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          name="name"
          required
          placeholder="Your Name *"
          className="w-full bg-background border border-input px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 placeholder:text-muted-foreground"
        />
        <input
          name="phone"
          required
          placeholder="Phone Number *"
          className="w-full bg-background border border-input px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 placeholder:text-muted-foreground"
        />
      </div>
      <input
        name="email"
        type="email"
        required
        placeholder="Email Address *"
        className="w-full bg-background border border-input px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 placeholder:text-muted-foreground"
      />
      <select
        name="projectType"
        className="w-full bg-background border border-input px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground"
      >
        <option value="">Select Project Type</option>
        <option value="eot-crane">EOT Crane Erection</option>
        <option value="chimney">Industrial Chimney</option>
        <option value="bridge">Bridge / Girder Work</option>
        <option value="peb">PEB Structure</option>
        <option value="heavy-machinery">Heavy Machinery</option>
        <option value="other">Other</option>
      </select>
      <textarea
        name="message"
        required
        rows={4}
        placeholder="Describe your project requirements..."
        className="w-full bg-background border border-input px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none placeholder:text-muted-foreground"
      />
      <Button type="submit" size="lg" className="w-full font-bold uppercase tracking-widest">
        Send Inquiry
      </Button>
    </form>
  );
}
