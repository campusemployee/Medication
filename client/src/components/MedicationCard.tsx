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
    <Card className="w-full">
      <CardHeader className="space-y-2 pb-4">
        <div>
          <CardTitle className="text-3xl font-bold text-foreground mb-2" data-testid="text-medication-name">
            {medication.genericName}
          </CardTitle>
          <Badge variant="secondary" className="text-base px-3 py-1" data-testid="text-brand-names">
            {medication.brandNames}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-chart-2 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground mb-1">Primary Use</h3>
              <p className="text-foreground" data-testid="text-primary-use">{medication.primaryUse}</p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-start gap-3">
            <Pill className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground mb-1">How to Take</h3>
              <p className="text-foreground" data-testid="text-how-to-take">{medication.howToTake}</p>
            </div>
          </div>
        </div>

        <div className="bg-destructive/10 border border-destructive/20 rounded-md p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-destructive mb-1">Important Warnings</h3>
              <p className="text-destructive-foreground" data-testid="text-warnings">{medication.warnings}</p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-start gap-3">
            <FileText className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground mb-1">Common Side Effects</h3>
              <p className="text-muted-foreground" data-testid="text-side-effects">{medication.sideEffects}</p>
            </div>
          </div>
        </div>

        <Button 
          onClick={onSearchAgain}
          className="w-full h-12 text-base mt-4"
          data-testid="button-search-again"
        >
          <RotateCcw className="mr-2 h-5 w-5" />
          Search Again
        </Button>
      </CardContent>
    </Card>
  );
}
