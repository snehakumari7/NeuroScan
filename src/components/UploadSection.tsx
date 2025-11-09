import { useCallback } from "react";
import { Upload, Image as ImageIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

interface UploadSectionProps {
  onImageUpload: (imageUrl: string) => void;
  selectedImage: string | null;
}

const UploadSection = ({ onImageUpload, selectedImage }: UploadSectionProps) => {
  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        toast.error("Please upload a valid image file");
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        onImageUpload(result);
        toast.success("MRI scan uploaded successfully");
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        onImageUpload(result);
        toast.success("MRI scan uploaded successfully");
      };
      reader.readAsDataURL(file);
    } else {
      toast.error("Please upload a valid image file");
    }
  }, [onImageUpload]);

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-card-foreground mb-4">Upload MRI Scan</h3>
      
      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className="relative border-2 border-dashed border-border rounded-lg p-8 hover:border-primary transition-colors cursor-pointer bg-muted/30"
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        {selectedImage ? (
          <div className="space-y-4">
            <div className="flex justify-center">
              <img
                src={selectedImage}
                alt="Uploaded MRI"
                className="max-h-64 rounded-lg shadow-lg object-contain"
              />
            </div>
            <p className="text-center text-sm text-muted-foreground">
              Click or drag to replace image
            </p>
          </div>
        ) : (
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="p-4 rounded-full bg-primary/10">
                <Upload className="w-8 h-8 text-primary" />
              </div>
            </div>
            <div>
              <p className="text-foreground font-medium mb-1">
                Drop your MRI scan here, or click to browse
              </p>
              <p className="text-sm text-muted-foreground">
                Supports JPG, PNG, DICOM (max 10MB)
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
        <ImageIcon className="w-4 h-4 flex-shrink-0 mt-0.5" />
        <p>
          Image will be preprocessed to 150×150 pixels and normalized before analysis
        </p>
      </div>
    </Card>
  );
};

export default UploadSection;
