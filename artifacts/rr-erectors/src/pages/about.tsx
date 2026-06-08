import { motion } from "framer-motion";
import { Building2, CheckCircle2, Factory, HardHat, ShieldCheck, Phone, Mail } from "lucide-react";
import { fadeUp, fadeLeft, fadeRight, scaleIn, staggerContainer, viewportOnce } from "@/lib/animations";

export default function About() {
  const industries = [
    "Paper Mills",
    "Sugar Mills",
    "Steel Plants",
    "Cement Industries",
    "Infrastructure",
    "Heavy Machine Manufacturing",
  ];

  const milestones = [
    { year: "1980s", event: "Founded as a structural contractor for local erection & dismantling work in UP." },
    { year: "1990s", event: "Expanded to Paper Mills and Sugar Mills across North India with winch machine fleet." },
    { year: "2000s", event: "Became a registered vendor for Cranex, Dhiraj Cranes, and Century Cranes." },
    { year: "2010s", event: "Scaled to pan-India operations including bridge girder and chimney erection projects." },
    { year: "2020s", event: "Capacity upgraded to 150 Tons manually; Metro crane commissioning projects executed." },
  ];

  return (
    <div className="min-h-screen bg-background">

      {/* Header */}
      <div className="bg-foreground text-background py-16 md:py-24 border-b-4 border-primary overflow-hidden relative">
        <motion.div
          className="absolute right-0 top-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/4"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <div className="container mx-auto px-4 md:px-6 relative">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-xs font-bold uppercase tracking-widest text-primary mb-3"
          >
            Our Story
          </motion.p>
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-4"
          >
            About Us
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 max-w-3xl"
          >
            Building the backbone of India's industry for over four decades.
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

          {/* Main Content */}
          <div className="lg:col-span-8 space-y-14">

            {/* History */}
            <motion.section
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <motion.h2 variants={fadeLeft} className="text-2xl md:text-3xl font-bold uppercase tracking-tight mb-6 flex items-center gap-3">
                <Factory className="w-7 h-7 text-primary shrink-0" />
                Our History
              </motion.h2>
              <motion.div variants={fadeUp} className="space-y-4 text-muted-foreground leading-relaxed">
                <p className="text-base md:text-lg">
                  Founded over 40 years ago, M/S R.R. ERECTORS began with a clear mission: to provide unparalleled structural erection and dismantling services to India's growing industrial sector.
                </p>
                <p className="text-base md:text-lg">
                  What started as a small local operation has grown into a heavy-machinery powerhouse. We have successfully completed complex installations for turbines, bridges, PEB structures, boiler tanks, and transformers across the country. Our deep expertise allows us to handle capacities up to 150 tons manually using advanced Winch Machines and Derricks.
                </p>
                <motion.p
                  variants={scaleIn}
                  className="text-base md:text-lg font-black text-foreground border-l-4 border-primary pl-4 py-1 italic"
                >
                  "Built to last. Engineered to perfection. Executed with absolute safety."
                </motion.p>
              </motion.div>
            </motion.section>

            {/* Timeline */}
            <motion.section
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="border-t border-border pt-10"
            >
              <motion.h2 variants={fadeLeft} className="text-2xl md:text-3xl font-bold uppercase tracking-tight mb-8 flex items-center gap-3">
                <HardHat className="w-7 h-7 text-primary shrink-0" />
                Our Journey
              </motion.h2>
              <div className="relative ml-4">
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-border" />
                <div className="space-y-0">
                  {milestones.map((m, i) => (
                    <motion.div key={i} variants={fadeLeft} className="relative pl-8 pb-8">
                      <div className="absolute left-0 top-1 w-2.5 h-2.5 rounded-full bg-primary -translate-x-[5px] ring-4 ring-background" />
                      <span className="text-xs font-black uppercase tracking-widest text-primary">{m.year}</span>
                      <p className="mt-1 text-sm md:text-base text-muted-foreground leading-relaxed">{m.event}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.section>

            {/* Industries */}
            <motion.section
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="border-t border-border pt-10"
            >
              <motion.h2 variants={fadeLeft} className="text-2xl md:text-3xl font-bold uppercase tracking-tight mb-6 flex items-center gap-3">
                <ShieldCheck className="w-7 h-7 text-primary shrink-0" />
                Industries We Serve
              </motion.h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {industries.map((ind, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    className="flex items-center gap-3 bg-card p-4 border border-border hover:border-primary/40 transition-colors group"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 group-hover:scale-110 transition-transform" />
                    <span className="font-bold uppercase tracking-wide text-sm">{ind}</span>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">

            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="bg-card border border-border shadow-md p-6 md:p-8 relative overflow-hidden sticky top-24"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
              <h3 className="text-lg font-bold uppercase mb-6 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-primary" />
                Company Details
              </h3>

              <div className="space-y-4 text-sm">
                {[
                  { label: "Company Name", value: "M/S R.R. ERECTORS", mono: false },
                  { label: "GSTN Number", value: "09AOLPA2418P1ZO", mono: true },
                  { label: "Experience", value: "40+ Years", mono: false },
                  { label: "Lifting Capacity", value: "Up to 150 Tons (Manual/Winch)", mono: false },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    className={i > 0 ? "pt-4 border-t border-border" : ""}
                  >
                    <p className="text-muted-foreground mb-1 uppercase tracking-wider text-xs font-bold">{item.label}</p>
                    <p className={`font-bold text-base ${item.mono ? "font-mono bg-muted px-2 py-1 text-sm" : "text-primary"}`}>{item.value}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-border">
                <h4 className="text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                  <HardHat className="w-4 h-4 text-primary" />
                  Leadership Team
                </h4>
                <div className="space-y-4">
                  {[
                    { name: "Nawazish Siddiqui", role: "Director / Operations Head", phone: "+91 9634119193" },
                    { name: "Rashid Ali", role: "Technical Director", phone: "+91 9411068202" },
                  ].map((person, i) => (
                    <div key={i} className={i > 0 ? "pt-4 border-t border-border" : ""}>
                      <p className="font-bold text-base text-primary">{person.name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{person.role}</p>
                      <a href={`tel:${person.phone.replace(/\s/g, "")}`} className="flex items-center gap-1 mt-1.5 text-sm font-mono hover:text-primary transition-colors">
                        <Phone className="w-3 h-3" />{person.phone}
                      </a>
                    </div>
                  ))}
                  <div className="pt-4 border-t border-border">
                    <a href="mailto:rrerectors786@gmail.com" className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
                      <Mail className="w-4 h-4 text-primary shrink-0" />
                      rrerectors786@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
