import { useListInquiries, getListInquiriesQueryKey, useResolveInquiry } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CheckCircle2, Clock, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function AdminInquiries() {
  const { data: inquiries, isLoading } = useListInquiries({ query: { queryKey: getListInquiriesQueryKey() } });
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  // NOTE: Assuming useResolveInquiry takes { id }
  const resolveInquiry = useResolveInquiry();

  const handleResolve = (id: number) => {
    resolveInquiry.mutate({ id }, {
      onSuccess: () => {
        // Optimistic update or refetch
        queryClient.invalidateQueries({ queryKey: getListInquiriesQueryKey() });
        toast({ title: "Inquiry Resolved", description: "The lead has been marked as handled." });
      }
    });
  };

  if (isLoading) return <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground uppercase mb-2">Inquiries & Leads</h1>
        <p className="text-muted-foreground">Manage customer quotes and contact requests.</p>
      </div>

      <div className="bg-card border border-border shadow-sm rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted text-muted-foreground uppercase font-bold text-xs tracking-wider">
              <tr>
                <th className="px-6 py-4">Client Contact</th>
                <th className="px-6 py-4">Project Request</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {inquiries?.map(inquiry => (
                <tr key={inquiry.id} className={`transition-colors ${inquiry.status === "New" ? "bg-card" : "bg-muted/30"}`}>
                  <td className="px-6 py-4">
                    <p className="font-bold text-foreground text-base mb-1">{inquiry.name}</p>
                    <div className="flex flex-col gap-1 text-xs text-muted-foreground">
                      <a href={`tel:${inquiry.phone}`} className="flex items-center gap-1 hover:text-primary"><Phone className="w-3 h-3" /> {inquiry.phone}</a>
                      <a href={`mailto:${inquiry.email}`} className="flex items-center gap-1 hover:text-primary"><Mail className="w-3 h-3" /> {inquiry.email}</a>
                    </div>
                  </td>
                  <td className="px-6 py-4 max-w-sm">
                    <Badge variant="outline" className="mb-2 uppercase text-[10px] tracking-widest">{inquiry.projectType}</Badge>
                    <p className="text-muted-foreground line-clamp-2">{inquiry.message}</p>
                    <p className="text-[10px] text-muted-foreground/60 mt-2">{new Date(inquiry.createdAt).toLocaleString()}</p>
                  </td>
                  <td className="px-6 py-4">
                    {inquiry.status === "New" ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-bold bg-primary/20 text-primary uppercase tracking-wider">
                        <Clock className="w-3 h-3" /> New
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-bold bg-green-500/20 text-green-600 uppercase tracking-wider">
                        <CheckCircle2 className="w-3 h-3" /> Resolved
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    {inquiry.status === "New" && (
                      <Button 
                        size="sm" 
                        variant="default"
                        className="font-bold uppercase text-xs tracking-wider"
                        onClick={() => handleResolve(inquiry.id)}
                        disabled={resolveInquiry.isPending}
                      >
                        Mark Resolved
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
              {(!inquiries || inquiries.length === 0) && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">No inquiries received yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
