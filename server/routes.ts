import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";

const searchQuerySchema = z.object({
  query: z.string().min(1),
});

export async function registerRoutes(app: Express): Promise<Server> {
  const FDA_API_KEY = process.env.FDA_API_KEY;

  app.get("/api/medications/search", async (req, res) => {
    try {
      const { query } = searchQuerySchema.parse(req.query);

      // Search by generic name or brand name
      const searchQuery = `openfda.generic_name:"${query}"^10+openfda.brand_name:"${query}"^5`;
      const apiUrl = `https://api.fda.gov/drug/label.json?search=${encodeURIComponent(searchQuery)}&limit=10${FDA_API_KEY ? `&api_key=${FDA_API_KEY}` : ''}`;

      const response = await fetch(apiUrl);

      if (!response.ok) {
        if (response.status === 404) {
          return res.json({ results: [] });
        }
        throw new Error(`FDA API error: ${response.status}`);
      }

      const data = await response.json();

      // Transform FDA data into our simplified format
      const medications = (data.results || []).map((result: any) => {
        const openfda = result.openfda || {};
        
        // Use stable ID from FDA (SPL set ID is most stable)
        // Fallback to hash of generic name + brand name for stability
        const genericName = openfda.generic_name?.[0] || openfda.substance_name?.[0] || 'Unknown';
        const brandName = openfda.brand_name?.[0] || '';
        const fallbackId = `${genericName}-${brandName}`.toLowerCase().replace(/\s+/g, '-');
        const stableId = openfda.spl_set_id?.[0] || openfda.spl_id?.[0] || openfda.product_ndc?.[0] || fallbackId;
        
        // Extract brand names
        const brandNames = openfda.brand_name?.slice(0, 3).join(', ') || 'Generic';
        
        // Extract primary use from indications
        let primaryUse = 'Information not available';
        if (result.indications_and_usage?.[0]) {
          const indication = result.indications_and_usage[0];
          // Extract first sentence or first 200 chars
          const match = indication.match(/^[^.!?]+[.!?]/);
          primaryUse = match ? match[0].replace(/\s+/g, ' ').trim() : 
                       indication.substring(0, 200).replace(/\s+/g, ' ').trim() + '...';
        }
        
        // Extract warnings
        let warnings = 'No specific warnings listed';
        if (result.warnings?.[0]) {
          const warningText = result.warnings[0];
          const match = warningText.match(/^[^.!?]+[.!?]/);
          warnings = match ? match[0].replace(/\s+/g, ' ').trim() : 
                    warningText.substring(0, 200).replace(/\s+/g, ' ').trim() + '...';
        } else if (result.boxed_warning?.[0]) {
          const boxedWarning = result.boxed_warning[0];
          warnings = boxedWarning.substring(0, 200).replace(/\s+/g, ' ').trim() + '...';
        }
        
        // Extract how to take
        let howToTake = 'Follow your doctor\'s instructions';
        if (result.dosage_and_administration?.[0]) {
          const dosage = result.dosage_and_administration[0];
          const match = dosage.match(/^[^.!?]+[.!?]/);
          howToTake = match ? match[0].replace(/\s+/g, ' ').trim() : 
                     dosage.substring(0, 200).replace(/\s+/g, ' ').trim() + '...';
        }
        
        // Extract side effects
        let sideEffects = 'Consult your doctor about potential side effects';
        if (result.adverse_reactions?.[0]) {
          const reactions = result.adverse_reactions[0];
          const match = reactions.match(/^[^.!?]+[.!?]/);
          sideEffects = match ? match[0].replace(/\s+/g, ' ').trim() : 
                       reactions.substring(0, 200).replace(/\s+/g, ' ').trim() + '...';
        }

        return {
          id: stableId,
          genericName,
          brandNames,
          primaryUse,
          howToTake,
          warnings,
          sideEffects,
        };
      });

      res.json({ results: medications });
    } catch (error) {
      console.error('Error searching medications:', error);
      
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: 'Invalid search query' });
      }
      
      res.status(500).json({ 
        error: 'Failed to search medications',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
