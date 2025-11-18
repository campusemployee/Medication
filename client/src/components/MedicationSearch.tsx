import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";
import { medications, type Medication } from "@shared/schema";

interface MedicationSearchProps {
  onSelectMedication: (medication: Medication | null) => void;
}

export default function MedicationSearch({ onSelectMedication }: MedicationSearchProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredMeds, setFilteredMeds] = useState<Medication[]>([]);

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    
    if (value.trim() === "") {
      setFilteredMeds([]);
      return;
    }

    const filtered = medications.filter(med => 
      med.genericName.toLowerCase().includes(value.toLowerCase()) ||
      med.brandNames.toLowerCase().includes(value.toLowerCase())
    );
    
    setFilteredMeds(filtered);
  };

  const handleSelectMedication = (medication: Medication) => {
    onSelectMedication(medication);
    setSearchTerm("");
    setFilteredMeds([]);
  };

  const handleReset = () => {
    setSearchTerm("");
    setFilteredMeds([]);
    onSelectMedication(null);
  };

  return (
    <div className="w-full">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Type medication name..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          className="pl-12 pr-12 h-14 text-lg border-2 border-primary focus-visible:ring-primary"
          data-testid="input-medication-search"
        />
        {searchTerm && (
          <Button
            size="icon"
            variant="ghost"
            onClick={handleReset}
            className="absolute right-2 top-1/2 -translate-y-1/2"
            data-testid="button-clear-search"
          >
            <X className="h-5 w-5" />
          </Button>
        )}
      </div>

      {searchTerm && filteredMeds.length > 0 && (
        <div className="mt-3 bg-card border border-card-border rounded-md shadow-md">
          {filteredMeds.map((med) => (
            <button
              key={med.id}
              onClick={() => handleSelectMedication(med)}
              className="w-full text-left px-4 py-3 hover-elevate active-elevate-2 border-b border-card-border last:border-b-0 first:rounded-t-md last:rounded-b-md"
              data-testid={`button-select-${med.genericName.toLowerCase()}`}
            >
              <div className="font-semibold text-foreground">{med.genericName}</div>
              <div className="text-sm text-muted-foreground">{med.brandNames}</div>
            </button>
          ))}
        </div>
      )}

      {searchTerm && filteredMeds.length === 0 && (
        <div className="mt-3 p-4 bg-card border border-card-border rounded-md">
          <p className="text-foreground mb-2">No medication found for "{searchTerm}"</p>
          <p className="text-sm text-muted-foreground">
            Try searching: Lisinopril, Metformin, Zoloft
          </p>
        </div>
      )}
    </div>
  );
}
