import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { medications, type Medication } from "@shared/schema";

interface AllMedicationsListProps {
  onSelectMedication: (medication: Medication) => void;
}

export default function AllMedicationsList({ onSelectMedication }: AllMedicationsListProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-xl">All Available Medications</CardTitle>
        <p className="text-sm text-muted-foreground">
          Click any medication to view details
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {medications.map((med) => (
            <Button
              key={med.id}
              variant="outline"
              onClick={() => onSelectMedication(med)}
              className="h-auto py-3 px-4 flex flex-col items-start text-left"
              data-testid={`button-med-${med.genericName.toLowerCase()}`}
            >
              <span className="font-semibold text-foreground">{med.genericName}</span>
              <span className="text-xs text-muted-foreground">{med.brandNames}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
