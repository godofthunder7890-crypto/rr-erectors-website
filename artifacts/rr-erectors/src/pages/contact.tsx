import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateInquiry } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      projectType: "",
      message: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    createInquiry.mutate({ data: values }, {
      onSuccess: () => {
        toast({
          title: "Inquiry Sent Successfully",
          description: "Our technical team will contact you shortly.",
        });
        form.reset();
      },
      onError: () => {
        toast({
          title: "Failed to send",
          description: "There was an error submitting your inquiry. Please try calling us.",
          variant: "destructive",
        });
      }
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-foreground text-background py-16 md:py-24 border-b-4 border-primary">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-4">Contact Us</h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            Get a quote for your next heavy industrial project.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-bold uppercase tracking-tight mb-8 text-foreground">Request a Consultation</h2>
            <div className="bg-card border border-border p-6 md:p-8 shadow-sm">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase text-xs font-bold tracking-widest text-muted-foreground">Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" className="bg-background" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase text-xs font-bold tracking-widest text-muted-foreground">Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="+91 9000000000" className="bg-background" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase text-xs font-bold tracking-widest text-muted-foreground">Email Address</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@company.com" className="bg-background" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="projectType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase text-xs font-bold tracking-widest text-muted-foreground">Project Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background">
                              <SelectValue placeholder="Select industry/project type" />
                            </SelectTrigger>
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
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase text-xs font-bold tracking-widest text-muted-foreground">Project Details</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Describe your requirements, capacity needs, and location..." 
                            className="min-h-[150px] bg-background resize-none" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full font-bold uppercase tracking-widest"
                    disabled={createInquiry.isPending}
                  >
                    {createInquiry.isPending ? "Sending..." : "Submit Inquiry"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-10">
            <div>
              <h2 className="text-3xl font-bold uppercase tracking-tight mb-8 text-foreground">Contact Information</h2>
              <div className="space-y-6">
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center rounded-sm shrink-0 border border-primary/20">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg uppercase mb-1">Direct Lines</h3>
                    <p className="text-muted-foreground mb-1">Nawazish Siddiqui (Director)</p>
                    <a href="tel:+919634119193" className="font-mono text-lg font-bold text-foreground hover:text-primary transition-colors block">+91 9634119193</a>
                    
                    <p className="text-muted-foreground mb-1 mt-4">Rashid Ali (Technical Director)</p>
                    <a href="tel:+919411068202" className="font-mono text-lg font-bold text-foreground hover:text-primary transition-colors block">+91 9411068202</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-6 border-t border-border">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center rounded-sm shrink-0 border border-primary/20">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg uppercase mb-1">Email Address</h3>
                    <p className="text-muted-foreground mb-1">For quotes and business inquiries</p>
                    <a href="mailto:rrerectors786@gmail.com" className="font-mono text-lg font-bold text-foreground hover:text-primary transition-colors block">rrerectors786@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-6 border-t border-border">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center rounded-sm shrink-0 border border-primary/20">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg uppercase mb-1">Office Location</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      M/S R.R. ERECTORS<br />
                      India<br />
                      <span className="text-xs font-bold uppercase tracking-widest mt-2 block">GSTN: 09AOLPA2418P1ZO</span>
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Map Placeholder */}
            <div className="h-64 bg-muted border border-border relative overflow-hidden flex items-center justify-center group">
              <div className="absolute inset-0 bg-foreground/5" />
              <MapPin className="w-10 h-10 text-muted-foreground opacity-50 absolute" />
              <p className="z-10 font-bold uppercase tracking-widest text-muted-foreground bg-background px-4 py-2 border border-border shadow-sm">Map View Coming Soon</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
