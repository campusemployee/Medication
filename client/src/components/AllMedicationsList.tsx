import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { medications, type Medication } from "@shared/schema";
import { Pill } from "lucide-react";

interface AllMedicationsListProps {
  onSelectMedication: (medication: Medication) => void;
}

export default function AllMedicationsList({ onSelectMedication }: AllMedicationsListProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Pill className="h-5 w-5 text-primary" />
          <CardTitle className="text-xl">Common Medications</CardTitle>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          Quick access to frequently asked medications
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {medications.map((med) => (
            <Button
              key={med.id}
              variant="outline"
              onClick={() => onSelectMedication(med)}
              className="h-auto py-3 px-4 flex flex-col items-start text-left transition-all duration-200"
              data-testid={`button-med-${med.genericName.toLowerCase()}`}
            >
              <span className="font-semibold text-foreground">{med.genericName}</span>
              <span className="text-xs text-muted-foreground mt-0.5">{med.brandNames}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
