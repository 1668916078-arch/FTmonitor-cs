import fs from 'fs';
import path from 'path';

const WAFER_ID = 'WF-TEST-001';
const X_MIN = 0;
const X_MAX = 50;
const Y_MIN = 0;
const Y_MAX = 50;
const TOTAL_DIES = 2000;

// Bins
// 1 = Pass
// 2 = Wipe Failure
// 3 = Leakage Current
// 4 = Block Failure
// 5 = Program Failure
// 6-8 = Other minor failures

const generateMockData = () => {
    let csvContent = "Wafer_ID,Die_X,Die_Y,Soft_Bin,Hard_Bin\n";
    let dieCount = 0;

    // Create a circular wafer pattern roughly
    const centerX = X_MAX / 2;
    const centerY = Y_MAX / 2;
    const radius = 24;

    for (let x = X_MIN; x <= X_MAX; x++) {
        for (let y = Y_MIN; y <= Y_MAX; y++) {
            // Check if inside circle
            const dist = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));

            if (dist <= radius) {
                // It's a valid die location

                // Determine Pass/Fail (approx 85% yield)
                let softBin = 1;
                let hardBin = 1;

                const rand = Math.random();

                if (rand > 0.85) {
                    // It's a fail
                    // Distribute failures: 
                    // 40% Bin 2, 25% Bin 3, 15% Bin 4, 10% Bin 5, 10% Others
                    const failType = Math.random();
                    if (failType < 0.40) softBin = 2;
                    else if (failType < 0.65) softBin = 3;
                    else if (failType < 0.80) softBin = 4;
                    else if (failType < 0.90) softBin = 5;
                    else {
                        // random between 6-8
                        softBin = Math.floor(Math.random() * 3) + 6;
                    }

                    // Add some edge clustering for Bin 2
                    if (dist > radius - 3 && Math.random() < 0.6) {
                        softBin = 2; // Edge wipe failure
                    }
                }

                hardBin = softBin; // Usually hard bin matches soft bin in simple cases

                csvContent += `${WAFER_ID},${x},${y},${softBin},${hardBin}\n`;
                dieCount++;
            }
        }
    }

    console.log(`Generated ${dieCount} dies.`);

    const outputPath = path.join(process.cwd(), 'mock_test_data.csv');
    fs.writeFileSync(outputPath, csvContent);
    console.log(`Saved to ${outputPath}`);
};

generateMockData();
