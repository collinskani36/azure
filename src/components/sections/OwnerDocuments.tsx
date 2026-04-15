import { FileText, Image, Eye, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ownerDocuments } from "@/data/mock";
import { toast } from "sonner";

// TODO: connect to Supabase storage

interface Props {
  ownerId: string;
}

export default function OwnerDocuments({ ownerId }: Props) {
  const docs = ownerDocuments.filter((d) => d.ownerId === ownerId);

  const handleView = (title: string) => {
    // TODO: connect to Supabase storage - open file preview
    toast.info("Preview", { description: `Viewing ${title}` });
  };

  const handleDownload = (title: string) => {
    // TODO: connect to Supabase storage - download file
    toast.success("Download started", { description: title });
  };

  return (
    <div className="space-y-3">
      {docs.length === 0 && (
        <div className="text-center py-8 text-muted-foreground text-sm">No documents found</div>
      )}
      {docs.map((doc) => (
        <div key={doc.id} className="flex items-center justify-between p-4 bg-muted rounded-xl gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              {doc.fileType === "pdf" ? (
                <FileText className="w-5 h-5 text-primary" />
              ) : (
                <Image className="w-5 h-5 text-primary" />
              )}
            </div>
            <div className="min-w-0">
              <div className="font-medium text-sm truncate">{doc.title}</div>
              <div className="text-xs text-muted-foreground">
                {doc.fileType.toUpperCase()} · {doc.uploadDate}
              </div>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => handleView(doc.title)}>
              <Eye className="w-4 h-4" />
            </Button>
            <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => handleDownload(doc.title)}>
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
