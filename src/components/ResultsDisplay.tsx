import { AlertCircle, CheckCircle, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { PredictionResult } from "@/pages/Index";

interface ResultsDisplayProps {
  result: PredictionResult;
  originalImage: string;
}

const ResultsDisplay = ({ result, originalImage }: ResultsDisplayProps) => {
  const getSeverityIcon = () => {
    switch (result.severity) {
      case "high":
        return <AlertCircle className="w-5 h-5 text-medical-danger" />;
      case "medium":
        return <AlertTriangle className="w-5 h-5 text-medical-warning" />;
      case "low":
        return <CheckCircle className="w-5 h-5 text-medical-success" />;
    }
  };

  const getSeverityColor = () => {
    switch (result.severity) {
      case "high":
        return "text-medical-danger bg-medical-danger/10 border-medical-danger/20";
      case "medium":
        return "text-medical-warning bg-medical-warning/10 border-medical-warning/20";
      case "low":
        return "text-medical-success bg-medical-success/10 border-medical-success/20";
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-6">Analysis Results</h3>
        
        {/* Classification Results */}
        <div className="space-y-6">
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-3">
              Detected Condition
            </h4>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-foreground">
                {result.tumorType}
              </span>
              <Badge variant="outline" className={getSeverityColor()}>
                {result.severity.toUpperCase()}
              </Badge>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-medium text-muted-foreground">
                Confidence Level
              </h4>
              <span className="text-lg font-semibold text-primary">
                {result.confidence.toFixed(1)}%
              </span>
            </div>
            <Progress value={result.confidence} className="h-3" />
          </div>

          {/* Heatmap Visualization */}
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-3">
              Tumor Localization (Grad-CAM)
            </h4>
            <div className="relative rounded-lg overflow-hidden bg-black">
              <img
                src={originalImage}
                alt="Heatmap visualization"
                className="w-full h-auto"
              />
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Heatmap visualization showing model attention regions
            </p>
          </div>

          <div className="pt-4 border-t border-border">
            <div className="flex items-start gap-3">
              {getSeverityIcon()}
              <div>
                <h4 className="text-sm font-medium text-foreground mb-2">
                  Medical Recommendation
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {result.recommendation}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ResultsDisplay;
