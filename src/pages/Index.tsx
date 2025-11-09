import { useState } from "react";
import { Upload, Brain, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import UploadSection from "@/components/UploadSection";
import ResultsDisplay from "@/components/ResultsDisplay";
import { toast } from "sonner";

export type TumorType = "No Tumor" | "Glioma" | "Meningioma" | "Pituitary";

export interface PredictionResult {
  tumorType: TumorType;
  confidence: number;
  heatmapUrl: string;
  recommendation: string;
  severity: "low" | "medium" | "high";
  tumorPosition: { x: number; y: number }; // Position as percentage (0-100)
}

const Index = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);

  const handleImageUpload = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    setResult(null);
  };

  const analyzeMRI = async () => {
    if (!selectedImage) {
      toast.error("Please upload an MRI scan first");
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate API call - Replace with actual backend endpoint
    setTimeout(() => {
      const mockResults: PredictionResult[] = [
        {
          tumorType: "Glioma",
          confidence: 94.2,
          heatmapUrl: selectedImage,
          recommendation: "High-grade glioma detected. Immediate consultation with neuro-oncologist recommended. Consider MRI with contrast and possible biopsy for definitive diagnosis.",
          severity: "high",
          tumorPosition: { x: 45, y: 40 } // Upper left region
        },
        {
          tumorType: "Meningioma",
          confidence: 87.5,
          heatmapUrl: selectedImage,
          recommendation: "Meningioma detected. Generally benign and slow-growing. Schedule follow-up imaging in 6 months and consult with neurosurgeon for surgical evaluation if symptomatic.",
          severity: "medium",
          tumorPosition: { x: 55, y: 35 } // Upper right region
        },
        {
          tumorType: "Pituitary",
          confidence: 91.3,
          heatmapUrl: selectedImage,
          recommendation: "Pituitary tumor detected. Schedule endocrinology consultation and hormone level testing. Most pituitary tumors are treatable with medication or minimally invasive surgery.",
          severity: "medium",
          tumorPosition: { x: 50, y: 60 } // Lower center region
        },
        {
          tumorType: "No Tumor",
          confidence: 98.1,
          heatmapUrl: selectedImage,
          recommendation: "No tumor detected. Brain tissue appears normal. Continue routine health monitoring and follow up if symptoms develop.",
          severity: "low",
          tumorPosition: { x: 50, y: 50 } // Center (no actual tumor)
        }
      ];

      const randomResult = mockResults[Math.floor(Math.random() * mockResults.length)];
      setResult(randomResult);
      setIsAnalyzing(false);
      toast.success("Analysis complete");
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent">
              <Brain className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">NeuroScan AI</h1>
              <p className="text-sm text-muted-foreground">Brain Tumor Detection System</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Info Banner */}
          <Card className="p-6 bg-secondary border-secondary">
            <div className="flex items-start gap-4">
              <Activity className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h2 className="font-semibold text-secondary-foreground mb-2">
                  Advanced MRI Analysis
                </h2>
                <p className="text-sm text-secondary-foreground/80">
                  Upload a brain MRI scan to detect potential tumors. Our AI model analyzes the image
                  and provides classification, confidence levels, and medical recommendations. This is
                  a demonstration interface - connect your TensorFlow backend API for production use.
                </p>
              </div>
            </div>
          </Card>

          {/* Upload and Results Side by Side */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Upload Section - Left */}
            <UploadSection 
              onImageUpload={handleImageUpload}
              selectedImage={selectedImage}
            />

            {/* Results Section - Right */}
            {result ? (
              <ResultsDisplay result={result} originalImage={selectedImage!} />
            ) : (
              <Card className="p-6 flex items-center justify-center min-h-[400px]">
                <div className="text-center space-y-4">
                  <Brain className="w-16 h-16 text-muted-foreground mx-auto opacity-50" />
                  <p className="text-muted-foreground">
                    Upload an MRI scan and click analyze to see results
                  </p>
                </div>
              </Card>
            )}
          </div>

          {/* Action Button */}
          <div className="flex justify-center mt-6">
            <Button
              onClick={analyzeMRI}
              disabled={!selectedImage || isAnalyzing}
              size="lg"
              className="min-w-[200px]"
            >
              {isAnalyzing ? (
                <>
                  <Activity className="w-5 h-5 mr-2 animate-pulse" />
                  Analyzing...
                </>
              ) : result ? (
                <>
                  <Brain className="w-5 h-5 mr-2" />
                  Another Scan
                </>
              ) : (
                <>
                  <Brain className="w-5 h-5 mr-2" />
                  Analyze MRI Scan
                </>
              )}
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <p className="text-sm text-muted-foreground text-center">
            ⚠️ For demonstration purposes only. Not for clinical diagnosis. Always consult healthcare professionals.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
