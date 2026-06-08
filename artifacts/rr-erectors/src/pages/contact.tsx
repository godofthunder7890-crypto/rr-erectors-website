import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useCreateInquiry } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, MessageSquare } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { fadeUp, fadeLeft, fadeRight, staggerContainer, viewportOnce } from "@/lib/animations";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email is required"),
  projectType: z.string().min(1, "Please select a project type"),
  message: z.string().min(10, "Please provide project details"),
});

export default function Contact() {
  const { toast } = useToast();
  const createInquiry = useCreateInquiry();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", phone: "", email: "", projectType: "", message: "" },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    createInquiry.mutate({ data: values }, {
      onSuccess: () => {
        toast({ title: "Inquiry Sent Successfully", description: "Our technical team will contact you shortly." });
        form.reset();
      },
      onError: () => {
        toast({ title: "Failed to send", description: "Please try calling us directly.", variant: "destructive" });
      },
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Direct Lines",
      content: (
        <div className="space-y-2">
          <div>
            <p className="text-xs text-muted-foreground">Nawazish Siddiqui (Director)</p>
            <a href="tel:+919634119193" className="font-mono text-base md:text-lg font-bold text-foreground hover:text-primary transition-colors block">+91 9634119193</a>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Rashid Ali (Technical Director)</p>
            <a href="tel:+919411068202" className="font-mono text-base md:text-lg font-bold text-foreground hover:text-primary transition-colors block">+91 9411068202</a>
          </div>
        </div>
      ),
    },
    {
      icon: Mail,
      title: "Email Address",
      content: (
        <div>
          <p className="text-xs text-muted-foreground mb-1">For quotes and business inquiries</p>
          <a href="mailto:rrerectors786@gmail.com" className="font-mono text-sm md:text-base font-bold text-foreground hover:text-primary transition-colors break-all">rrerectors786@gmail.com</a>
        </div>
      ),
    },
    {
      icon: MessageSquare,
      title: "WhatsApp",
      content: (
        <div>
          <p className="text-xs text-muted-foreground mb-1">Instant message us</p>
          <a href="https://wa.me/919634119193" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold text-[#25D366] hover:underline text-sm">
            +91 9634119193 — Chat Now
          </a>
        </div>
      ),
    },
    {
      icon: MapPin,
      title: "Office Location",
      content: (
        <div className="text-sm text-muted-foreground leading-relaxed">
          M/S R.R. ERECTORS<br />
          India<br />
          <span className="text-xs font-bold uppercase tracking-widest mt-1 block text-foreground">GSTN: 09AOLPA2418P1ZO</span>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-background">

      {/* Header */}
      <div className="bg-foreground text-background py-16 md:py-24 border-b-4 border-primary overflow-hidden relative">
        <div className="container mx-auto px-4 md:px-6 relative">
          <motion.p variants={fadeUp} initial="hidden" animate="visible" className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Get In Touch</motion.p>
          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }} className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-4">Contact Us</motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.2 }} className="text-lg md:text-xl text-gray-400 max-w-3xl">Get a quote for your next heavy industrial project.</motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

          {/* Contact Form */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight mb-6 md:mb-8 text-foreground">Request a Consultation</h2>
            <div className="bg-card border border-border p-5 md:p-8 shadow-sm">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FormField control={form.control} name="name" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase text-xs font-bold tracking-widest text-muted-foreground">Full Name</FormLabel>
                        <FormControl><Input placeholder="Your name" className="bg-background" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="phone" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase text-xs font-bold tracking-widest text-muted-foreground">Phone Number</FormLabel>
                        <FormControl><Input placeholder="+91 9000000000" className="bg-background" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>

                  <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase text-xs font-bold tracking-widest text-muted-foreground">Email Address</FormLabel>
                      <FormControl><Input type="email" placeholder="you@company.com" className="bg-background" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <FormField control={form.control} name="projectType" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase text-xs font-bold tracking-widest text-muted-foreground">Project Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-background"><SelectValue placeholder="Select project type" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="eot-crane">EOT Crane Erection</SelectItem>
                          <SelectItem value="chimney">Industrial Chimney</SelectItem>
                          <SelectItem value="bridge">Bridge / Girder Work</SelectItem>
                          <SelectItem value="peb">PEB Structure</SelectItem>
                          <SelectItem value="heavy-machinery">Heavy Machinery (Turbine/Transformer)</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <FormField control={form.control} name="message" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase text-xs font-bold tracking-widest text-muted-foreground">Project Details</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Describe your requirements, capacity needs, and location..."
                          className="min-h-[130px] md:min-h-[150px] bg-background resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <motion.div whileTap={{ scale: 0.99 }}>
                    <Button type="submit" size="lg" className="w-full font-bold uppercase tracking-widest" disabled={createInquiry.isPending}>
                      {createInquiry.isPending ? "Sending..." : "Submit Inquiry"}
                    </Button>
                  </motion.div>
                </form>
              </Form>
            </div>
          </motion.div>

          {/* Contact Details */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="space-y-6"
          >
            <motion.h2 variants={fadeRight} className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-foreground">Contact Information</motion.h2>

            <div className="space-y-4">
              {contactInfo.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    variants={fadeRight}
                    className="flex items-start gap-4 bg-card border border-border p-4 md:p-5 hover:border-primary/40 transition-colors group"
                  >
                    <div className="w-11 h-11 bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20 group-hover:bg-primary/20 transition-colors mt-0.5">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-sm md:text-base uppercase mb-2">{item.title}</h3>
                      {item.content}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Map placeholder */}
            <motion.div
              variants={fadeRight}
              className="h-52 md:h-64 bg-muted border border-border relative overflow-hidden flex items-center justify-center group"
            >
              <div className="absolute inset-0 bg-foreground/5" />
              <div className="text-center z-10">
                <MapPin className="w-8 h-8 text-muted-foreground opacity-50 mx-auto mb-2" />
                <p className="font-bold uppercase tracking-widest text-muted-foreground text-sm bg-background px-4 py-2 border border-border shadow-sm">Map View Coming Soon</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
