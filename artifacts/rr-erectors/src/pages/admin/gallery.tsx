import { useState } from "react";
import { useListGallery, getListGalleryQueryKey, useCreateGalleryItem, useDeleteGalleryItem } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, Loader2, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function AdminGallery() {
  const { data: galleryItems, isLoading } = useListGallery({}, { query: { queryKey: getListGalleryQueryKey() } });
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const createItem = useCreateGalleryItem();
  const deleteItem = useDeleteGalleryItem();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({ title: "", category: "EOT Cranes", imageUrl: "" });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    createItem.mutate({ data: formData }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListGalleryQueryKey() });
        toast({ title: "Image Uploaded Successfully" });
        setIsDialogOpen(false);
        setFormData({ title: "", category: "EOT Cranes", imageUrl: "" });
      }
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this gallery item?")) {
      deleteItem.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListGalleryQueryKey() });
          toast({ title: "Image Deleted" });
        }
      });
    }
  };

  if (isLoading) return <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground uppercase mb-2">Manage Gallery</h1>
          <p className="text-muted-foreground">Upload and organize project photos.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="font-bold uppercase tracking-widest gap-2">
              <Plus className="w-4 h-4" /> Add Photo
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="uppercase font-bold text-xl">Upload Photo</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSave} className="space-y-4 mt-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-muted-foreground">Title/Description</label>
                <Input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-muted-foreground">Category</label>
                <Select value={formData.category} onValueChange={v => setFormData({...formData, category: v})}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="EOT Cranes">EOT Cranes</SelectItem>
                    <SelectItem value="Industrial Chimneys">Industrial Chimneys</SelectItem>
                    <SelectItem value="Bridges & Girders">Bridges & Girders</SelectItem>
                    <SelectItem value="Heavy Equipment">Heavy Equipment</SelectItem>
                    <SelectItem value="PEB Structures">PEB Structures</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-muted-foreground">Image URL</label>
                <Input required placeholder="https://..." value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
              </div>
              <Button type="submit" className="w-full font-bold uppercase" disabled={createItem.isPending}>
                Upload Image
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {galleryItems?.map(item => (
          <div key={item.id} className="group relative bg-card border border-border shadow-sm rounded-sm overflow-hidden aspect-square">
            <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4">
              <div className="flex justify-end">
                <Button variant="destructive" size="icon" className="h-8 w-8" onClick={() => handleDelete(item.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <div>
                <p className="text-xs font-bold text-primary uppercase mb-1">{item.category}</p>
                <p className="text-white font-bold text-sm line-clamp-2">{item.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {(!galleryItems || galleryItems.length === 0) && (
        <div className="p-12 text-center text-muted-foreground bg-card border border-border shadow-sm">
          <ImageIcon className="w-12 h-12 mx-auto mb-4 opacity-20" />
          <p>No images in the gallery yet.</p>
        </div>
      )}
    </div>
  );
}
