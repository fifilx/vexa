import { useState, useCallback } from "react";
import { Upload, FileImage, FileText, X, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: number;
}

const UploadSection = () => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const { toast } = useToast();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const processFile = (file: File) => {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    
    if (!validTypes.includes(file.type)) {
      toast({
        title: "Invalid file type",
        description: "Please upload an image (JPG, PNG, WebP) or PDF file.",
        variant: "destructive",
      });
      return;
    }

    const newFile: UploadedFile = {
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      type: file.type,
      size: file.size,
    };

    setUploadedFiles(prev => [...prev, newFile]);
    
    toast({
      title: "File uploaded successfully!",
      description: `${file.name} is being processed...`,
    });
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    files.forEach(processFile);
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      Array.from(e.target.files).forEach(processFile);
    }
  };

  const removeFile = (id: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== id));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <section id="how-it-works" className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Upload Your Insurance
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Drag and drop your insurance documents or click to browse. 
            We support images and PDFs.
          </p>
        </div>

        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300
            ${isDragOver 
              ? 'border-primary bg-primary/5 scale-[1.02]' 
              : 'border-border bg-card hover:border-primary/50 hover:bg-primary/5'
            }
          `}
        >
          <input
            type="file"
            id="file-upload"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            accept="image/jpeg,image/png,image/webp,application/pdf"
            multiple
            onChange={handleFileInput}
          />
          
          <div className={`
            w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-6 transition-all duration-300
            ${isDragOver ? 'bg-primary scale-110' : 'bg-primary/10'}
          `}>
            <Upload className={`w-10 h-10 transition-colors ${isDragOver ? 'text-primary-foreground' : 'text-primary'}`} />
          </div>
          
          <h3 className="text-xl font-semibold text-foreground mb-2">
            {isDragOver ? 'Drop your files here' : 'Drag & drop your insurance documents'}
          </h3>
          <p className="text-muted-foreground mb-6">
            or click to browse from your device
          </p>
          
          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <FileImage className="w-4 h-4" />
              JPG, PNG, WebP
            </span>
            <span className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              PDF
            </span>
          </div>
        </div>

        {/* Uploaded files list */}
        {uploadedFiles.length > 0 && (
          <div className="mt-8 space-y-3">
            <h4 className="text-sm font-medium text-muted-foreground mb-4">Uploaded Files</h4>
            {uploadedFiles.map(file => (
              <div 
                key={file.id}
                className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border"
              >
                <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-success" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{file.name}</p>
                  <p className="text-sm text-muted-foreground">{formatFileSize(file.size)}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeFile(file.id)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
            
            <Button variant="default" className="w-full mt-4">
              Process Documents
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default UploadSection;
