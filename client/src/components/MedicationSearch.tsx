import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, X, Loader2 } from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";
import type { Medication } from "@shared/schema";

interface MedicationSearchProps {
  onSelectMedication: (medication: Medication | null) => void;
}

export default function MedicationSearch({ onSelectMedication }: MedicationSearchProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 500);

  // Fetch from FDA API with proper queryFn
  const { data, isLoading, error } = useQuery<{ results: Medication[] }>({
    queryKey: ['/api/medications/search', debouncedSearch],
    queryFn: async ({ queryKey }) => {
      const [, query] = queryKey;
      const response = await fetch(`/api/medications/search?query=${encodeURIComponent(query as string)}`);
      if (!response.ok) {
        throw new Error('Failed to search medications');
      }
      return response.json();
    },
    enabled: debouncedSearch.length >= 3,
  });

  const filteredMeds = data?.results || [];

  const handleSelectMedication = (medication: Medication) => {
    onSelectMedication(medication);
    setSearchTerm("");
  };

  const handleReset = () => {
    setSearchTerm("");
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
          onChange={(e) => setSearchTerm(e.target.value)}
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

      {searchTerm.length > 0 && searchTerm.length < 3 && (
        <div className="mt-3 p-3 bg-muted rounded-md">
          <p className="text-sm text-muted-foreground">
            Type at least 3 characters to search
          </p>
        </div>
      )}

      {isLoading && debouncedSearch && (
        <div className="mt-3 p-4 bg-card border border-card-border rounded-md flex items-center gap-3">
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
          <span className="text-muted-foreground">Searching FDA database...</span>
        </div>
      )}

      {error && (
        <div className="mt-3 p-4 bg-destructive/10 border border-destructive/20 rounded-md">
          <p className="text-destructive font-semibold mb-1">Search Error</p>
          <p className="text-sm text-destructive-foreground">
            Unable to search medications. Please try again later.
          </p>
        </div>
      )}

      {!isLoading && debouncedSearch && filteredMeds.length > 0 && (
        <div className="mt-3 bg-card border border-card-border rounded-md shadow-md animate-slide-in">
          {filteredMeds.map((med) => (
            <button
              key={med.id}
              onClick={() => handleSelectMedication(med)}
              className="w-full text-left px-4 py-3 hover-elevate active-elevate-2 border-b border-card-border last:border-b-0 first:rounded-t-md last:rounded-b-md"
              data-testid={`button-select-${med.genericName.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="font-semibold text-foreground">{med.genericName}</div>
              <div className="text-sm text-muted-foreground">{med.brandNames}</div>
            </button>
          ))}
        </div>
      )}

      {!isLoading && debouncedSearch && filteredMeds.length === 0 && (
        <div className="mt-3 p-4 bg-card border border-card-border rounded-md">
          <p className="text-foreground mb-2">No medication found for "{debouncedSearch}"</p>
          <p className="text-sm text-muted-foreground">
            Try searching: Lisinopril, Metformin, Lipitor, or Zoloft
          </p>
        </div>
      )}
    </div>
  );
}
