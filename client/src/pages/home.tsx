import { useState } from "react";
import { Heart, Info } from "lucide-react";
import MedicationSearch from "@/components/MedicationSearch";
import MedicationCard from "@/components/MedicationCard";
import AllMedicationsList from "@/components/AllMedicationsList";
import { Alert, AlertDescription } from "@/components/ui/alert";
import type { Medication } from "@shared/schema";

export default function Home() {
  const [selectedMedication, setSelectedMedication] = useState<Medication | null>(null);

  const handleSearchAgain = () => {
    setSelectedMedication(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <header className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Heart className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
              Hope Street Health
            </h1>
          </div>
          <h2 className="text-xl sm:text-2xl text-muted-foreground mb-3 font-medium">
            Medication Lookup
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Search official FDA medication information including uses, warnings, and side effects
          </p>
        </header>

        <main className="space-y-8">
          {!selectedMedication ? (
            <>
              <div className="bg-card border border-card-border rounded-lg p-6 sm:p-8 shadow-sm transition-all duration-200">
                <MedicationSearch onSelectMedication={setSelectedMedication} />
                <div className="mt-5 p-4 bg-accent/50 rounded-md border border-accent-border">
                  <p className="text-sm text-muted-foreground flex items-start gap-2">
                    <Info className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                    <span>
                      Search connects directly to the FDA database. Type at least 3 characters to begin.
                    </span>
                  </p>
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

        <footer className="mt-16 pt-8 border-t border-border">
          <Alert className="mb-6">
            <AlertDescription className="text-sm leading-relaxed">
              This tool provides FDA-sourced medication information for educational purposes. 
              Always consult your doctor or pharmacist before starting, stopping, or changing any medication.
            </AlertDescription>
          </Alert>
          <p className="text-center text-sm text-muted-foreground">
            Hope Street Health Center • Serving South Los Angeles with compassion
          </p>
        </footer>
      </div>
    </div>
  );
}
