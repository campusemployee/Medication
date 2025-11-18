import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Pill, AlertTriangle, FileText, RotateCcw } from "lucide-react";
import type { Medication } from "@shared/schema";

interface MedicationCardProps {
  medication: Medication;
  onSearchAgain: () => void;
}

export default function MedicationCard({ medication, onSearchAgain }: MedicationCardProps) {
  return (
    <Card className="w-full transition-all duration-300 shadow-lg animate-fade-in">
      <CardHeader className="space-y-3 pb-4">
        <div>
          <CardTitle className="text-3xl sm:text-4xl font-bold text-foreground mb-3" data-testid="text-medication-name">
            {medication.genericName}
          </CardTitle>
          <Badge variant="secondary" className="text-base px-3 py-1.5" data-testid="text-brand-names">
            {medication.brandNames}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="space-y-2 transition-all duration-200">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 p-2 bg-chart-2/10 rounded-md">
              <CheckCircle className="h-5 w-5 text-chart-2 flex-shrink-0" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1.5 text-lg">Primary Use</h3>
              <p className="text-foreground leading-relaxed" data-testid="text-primary-use">{medication.primaryUse}</p>
            </div>
          </div>
        </div>

        <div className="space-y-2 transition-all duration-200">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 p-2 bg-primary/10 rounded-md">
              <Pill className="h-5 w-5 text-primary flex-shrink-0" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1.5 text-lg">How to Take</h3>
              <p className="text-foreground leading-relaxed" data-testid="text-how-to-take">{medication.howToTake}</p>
            </div>
          </div>
        </div>

        <div className="bg-destructive/10 border-2 border-destructive/30 rounded-lg p-5 transition-all duration-200">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 p-2 bg-destructive/20 rounded-md">
              <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-destructive mb-2 text-lg">Important Warnings</h3>
              <p className="text-destructive-foreground leading-relaxed" data-testid="text-warnings">{medication.warnings}</p>
            </div>
          </div>
        </div>

        <div className="space-y-2 transition-all duration-200">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 p-2 bg-muted rounded-md">
              <FileText className="h-5 w-5 text-muted-foreground flex-shrink-0" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1.5 text-lg">Common Side Effects</h3>
              <p className="text-muted-foreground leading-relaxed" data-testid="text-side-effects">{medication.sideEffects}</p>
            </div>
          </div>
        </div>

        <Button 
          onClick={onSearchAgain}
          className="w-full h-12 text-base mt-6 transition-all duration-200"
          data-testid="button-search-again"
        >
          <RotateCcw className="mr-2 h-5 w-5" />
          Search Again
        </Button>
      </CardContent>
    </Card>
  );
}
