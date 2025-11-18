import { useState } from "react";
import { Heart } from "lucide-react";
import MedicationSearch from "@/components/MedicationSearch";
import MedicationCard from "@/components/MedicationCard";
import AllMedicationsList from "@/components/AllMedicationsList";
import type { Medication } from "@shared/schema";

export default function Home() {
  const [selectedMedication, setSelectedMedication] = useState<Medication | null>(null);

  const handleSearchAgain = () => {
    setSelectedMedication(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Heart className="h-8 w-8 text-primary" />
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
              Hope Street Health
            </h1>
          </div>
          <h2 className="text-xl sm:text-2xl text-muted-foreground mb-2">
            Medication Lookup
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            Find information about your medications including uses, warnings, and side effects
          </p>
        </header>

        <main className="space-y-6">
          {!selectedMedication ? (
            <>
              <div className="bg-card border border-card-border rounded-md p-6 shadow-sm">
                <MedicationSearch onSelectMedication={setSelectedMedication} />
                <div className="mt-4 text-sm text-muted-foreground">
                  <p className="mb-1">Try searching:</p>
                  <p className="font-medium">Lisinopril, Metformin, Zoloft</p>
                </div>
              </div>

              <AllMedicationsList onSelectMedication={setSelectedMedication} />
            </>
          ) : (
            <MedicationCard 
              medication={selectedMedication}
              onSearchAgain={handleSearchAgain}
            />
          )}
        </main>

        <footer className="mt-12 pt-6 border-t border-border text-center text-sm text-muted-foreground">
          <p className="mb-2">
            This tool provides basic medication information. Always consult your doctor or pharmacist for medical advice.
          </p>
          <p>
            Hope Street Health Center • Serving South Los Angeles
          </p>
        </footer>
      </div>
    </div>
  );
}
