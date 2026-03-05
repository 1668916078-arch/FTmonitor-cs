import Papa from 'papaparse';

export interface RawDie {
  Wafer_ID: string;
  Die_X: number;
  Die_Y: number;
  Soft_Bin: number;
  Hard_Bin: number;
  [key: string]: any;
}

export interface BinStats {
  bin: number;
  count: number;
  yieldLoss: number;
  cumulativeYieldLoss: number;
}

export interface ProcessedData {
  waferId: string;
  totalTested: number;
  passCount: number;
  yieldPercent: number;
  dies: RawDie[];
  paretoData: BinStats[];
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

// Typical passing bin is 1, but we might need to handle configurations.
// For now, let's assume Soft_Bin 1 (or Hard_Bin 1) is PASS.
const PASS_BINS = [1]; 

export const processNandData = async (file: File): Promise<ProcessedData> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true, // Auto convert to numbers where possible
      complete: (results) => {
        try {
          const rawDies = results.data as any[];
          
          if (rawDies.length === 0) {
            throw new Error("File is empty or could not be parsed.");
          }

          // Clean data: drop rows that don't have essential columns or have NaN coordinates
          const cleanedDies: RawDie[] = rawDies.filter(row => 
            row.Wafer_ID != null && 
            row.Die_X != null && !isNaN(Number(row.Die_X)) &&
            row.Die_Y != null && !isNaN(Number(row.Die_Y)) &&
            row.Soft_Bin != null && !isNaN(Number(row.Soft_Bin))
          ).map(row => ({
            ...row,
            Die_X: Number(row.Die_X),
            Die_Y: Number(row.Die_Y),
            Soft_Bin: Number(row.Soft_Bin),
            Hard_Bin: Number(row.Hard_Bin || row.Soft_Bin), // Fallback if Hard_Bin is missing
            Wafer_ID: String(row.Wafer_ID)
          }));

          if (cleanedDies.length === 0) {
             throw new Error("No valid test data found. Ensure file has Wafer_ID, Die_X, Die_Y, Soft_Bin columns.");
          }

          const waferId = cleanedDies[0].Wafer_ID;
          const totalTested = cleanedDies.length;
          
          let passCount = 0;
          const binCounts: Record<number, number> = {};

          let xMin = Infinity, xMax = -Infinity;
          let yMin = Infinity, yMax = -Infinity;

          cleanedDies.forEach(die => {
            // Min/max coords for wafer map
            if (die.Die_X < xMin) xMin = die.Die_X;
            if (die.Die_X > xMax) xMax = die.Die_X;
            if (die.Die_Y < yMin) yMin = die.Die_Y;
            if (die.Die_Y > yMax) yMax = die.Die_Y;

            // Yield & Binning
            const isPass = PASS_BINS.includes(die.Soft_Bin);
            if (isPass) {
              passCount++;
            } else {
              // Only count failing bins for pareto
              binCounts[die.Soft_Bin] = (binCounts[die.Soft_Bin] || 0) + 1;
            }
          });

          const yieldPercent = (passCount / totalTested) * 100;

          // Process Pareto Logic
          const failBins = Object.entries(binCounts)
            .map(([bin, count]) => ({
              bin: Number(bin),
              count
            }))
            .sort((a, b) => b.count - a.count); // sort descending

          let cumulativeCount = 0;
          const paretoData = failBins.map(item => {
            cumulativeCount += item.count;
            return {
              bin: item.bin,
              count: item.count,
              yieldLoss: (item.count / totalTested) * 100,
              cumulativeYieldLoss: (cumulativeCount / totalTested) * 100 
            };
          });

          resolve({
            waferId,
            totalTested,
            passCount,
            yieldPercent,
            dies: cleanedDies,
            paretoData,
            xMin,
            xMax,
            yMin,
            yMax
          });
        } catch (error) {
          reject(error instanceof Error ? error : new Error("Unknown error processing data"));
        }
      },
      error: (error) => {
        reject(error);
      }
    });
  });
};
