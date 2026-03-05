import React, { useEffect, useRef, useMemo } from 'react';
import type { ProcessedData } from '../utils/dataProcessor';
import { Map } from 'lucide-react';

interface WaferMapProps {
    data: ProcessedData;
}

const COLORS = [
    '#ef4444', // Red
    '#f59e0b', // Amber
    '#3b82f6', // Blue
    '#8b5cf6', // Purple
    '#ec4899', // Pink
    '#6366f1', // Indigo
    '#14b8a6', // Teal
    '#f97316', // Orange
];

const PASS_COLOR = '#10b981'; // Emerald/Green

export const WaferMap: React.FC<WaferMapProps> = ({ data }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Extract pure passing/failing bins for legend
    const legendItems = useMemo(() => {
        // We assume data.paretoData holds the failing bins sorted by count
        const topFails = data.paretoData.slice(0, 8).map((item, idx) => ({
            bin: item.bin,
            color: COLORS[idx % COLORS.length],
            count: item.count
        }));

        return [
            { bin: 'Pass (Bin 1)', color: PASS_COLOR, count: data.passCount },
            ...topFails
        ];
    }, [data]);

    // Create lookup for bin -> color
    const binColorMap = useMemo(() => {
        const map: Record<number, string> = {};
        // Assuming bin 1 is pass for this MVP. In reality, it should come from dataProcessor configuration
        map[1] = PASS_COLOR;

        // Assign colors to the top failing bins
        data.paretoData.slice(0, 8).forEach((item, idx) => {
            map[item.bin] = COLORS[idx % COLORS.length];
        });
        return map;
    }, [data]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // We need to figure out the scaling based on canvas size and coordinate range
        const width = canvas.width;
        const height = canvas.height;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Coordinate ranges
        // Adding some padding (+2) so dots don't clip at edges
        const rangeX = (data.xMax - data.xMin) + 2;
        const rangeY = (data.yMax - data.yMin) + 2;

        // Determine square size for each die to ensure it fits in the canvas
        const margin = 20;
        const availableWidth = width - margin * 2;
        const availableHeight = height - margin * 2;

        const dieSizeX = availableWidth / rangeX;
        const dieSizeY = availableHeight / rangeY;

        // Keep it perfectly square logic (wafer dots, not anamorphic stretching)
        const dieSize = Math.max(1, Math.min(dieSizeX, dieSizeY)) - 0.5;

        // Calculate center offsets so the wafer map is centered in the canvas
        const mapWidth = rangeX * dieSize;
        const mapHeight = rangeY * dieSize;
        const offsetX = (width - mapWidth) / 2;
        const offsetY = (height - mapHeight) / 2;

        // Draw dies
        data.dies.forEach(die => {
            // Normalizing coordinates so minX, minY is at top-left
            // Note: Y coordinates in wafer maps can sometimes be inverted depending on ATE.
            // We will draw it such that higher Y is lower down as is standard in canvas.
            const mappedX = die.Die_X - data.xMin;
            const mappedY = die.Die_Y - data.yMin;

            const px = offsetX + mappedX * dieSize;
            const py = offsetY + mappedY * dieSize;

            // Determine color based on bin
            // Use fallback color (gray) for bins that aren't top failures or pass
            const isPass = die.Soft_Bin === 1; // Assuming 1 is pass for mvp
            const color = isPass ? PASS_COLOR : (binColorMap[die.Soft_Bin] || '#64748b');

            ctx.fillStyle = color;

            // Draw as a small rectangle or circle
            if (dieSize > 4) {
                // Draw square with small gaps
                ctx.fillRect(px, py, dieSize, dieSize);
            } else {
                // Just draw a rect if it's super tiny, for performance
                ctx.fillRect(px, py, dieSize, dieSize);
            }
        });

    }, [data, binColorMap]);

    return (
        <div className="card animate-fade-in h-full flex flex-col">
            <h2 className="card-title">
                <Map size={20} className="text-primary" />
                Wafer Map Distribution
            </h2>
            <div className="flex-1 min-h-[350px] flex flex-col items-center justify-center">
                {/* We use specific width/height here to give a good high-res canvas, which CSS scales down if needed */}
                <canvas
                    ref={canvasRef}
                    width={800}
                    height={800}
                    style={{ width: '100%', maxHeight: '400px', objectFit: 'contain' }}
                />

                <div className="wafer-map-legend">
                    {legendItems.map(item => (
                        <div key={`legend-${item.bin}`} className="legend-item">
                            <div className="legend-color" style={{ backgroundColor: item.color }}></div>
                            <span>{item.bin} ({item.count.toLocaleString()})</span>
                        </div>
                    ))}
                    {data.paretoData.length > 8 && (
                        <div className="legend-item">
                            <div className="legend-color" style={{ backgroundColor: '#64748b' }}></div>
                            <span>Other Fails</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
