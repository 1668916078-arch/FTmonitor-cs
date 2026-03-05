import { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import { Download, RefreshCw } from 'lucide-react';

import { FileUpload } from './FileUpload';
import { YieldSummary } from './YieldSummary';
import { BinParetoChart } from './BinParetoChart';
import { WaferMap } from './WaferMap';
import { processNandData } from '../utils/dataProcessor';
import type { ProcessedData } from '../utils/dataProcessor';

export function YieldDashboard() {
    const [data, setData] = useState<ProcessedData | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isExporting, setIsExporting] = useState(false);
    const dashboardRef = useRef<HTMLDivElement>(null);

    const handleFileSelect = async (file: File) => {
        setIsLoading(true);
        setError(null);
        try {
            await new Promise(resolve => setTimeout(resolve, 50));
            const result = await processNandData(file);
            setData(result);
        } catch (err: any) {
            console.error(err);
            setError(err.message || 'Error processing file');
        } finally {
            setIsLoading(false);
        }
    };

    const handleReset = () => {
        setData(null);
        setError(null);
    };

    const handleExport = async () => {
        if (!dashboardRef.current) return;

        try {
            setIsExporting(true);

            const canvas = await html2canvas(dashboardRef.current, {
                scale: 2,
                backgroundColor: '#0f172a',
                logging: false,
                useCORS: true,
            });

            const image = canvas.toDataURL('image/png', 1.0);

            const link = document.createElement('a');
            link.download = `NAND_Report_${data?.waferId || 'wafer'}.png`;
            link.href = image;
            link.click();
        } catch (err) {
            console.error("Export failed", err);
            alert("Failed to export dashboard.");
        } finally {
            setIsExporting(false);
        }
    };

    return (
        <div className="animate-fade-in" style={{ padding: '1rem', maxWidth: '1400px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                        Yield Dashboard
                    </h1>
                    <p style={{ color: 'var(--text-muted)' }}>Analyze CP/FT wafer data</p>
                </div>

                {data && (
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button className="btn btn-secondary" onClick={handleReset}>
                            <RefreshCw size={18} />
                            New Data
                        </button>
                        <button
                            className="btn btn-primary"
                            onClick={handleExport}
                            disabled={isExporting}
                        >
                            <Download size={18} />
                            {isExporting ? 'Exporting...' : 'Export View'}
                        </button>
                    </div>
                )}
            </div>

            {!data && !isLoading && !error && (
                <div style={{ maxWidth: '600px', margin: '4rem auto' }}>
                    <FileUpload onFileSelect={handleFileSelect} isLoading={isLoading} />
                </div>
            )}

            {error && (
                <div style={{ maxWidth: '600px', margin: '4rem auto' }}>
                    <div className="card" style={{ borderColor: 'var(--danger)', backgroundColor: 'rgba(239, 68, 68, 0.1)' }}>
                        <h3 style={{ color: 'var(--danger)', marginBottom: '0.5rem' }}>Error Loading Data</h3>
                        <p>{error}</p>
                        <button className="btn btn-secondary" style={{ marginTop: '1rem' }} onClick={handleReset}>Try Again</button>
                    </div>
                </div>
            )}

            {isLoading && (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '40vh', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        border: '4px solid rgba(99, 102, 241, 0.2)',
                        borderTopColor: 'var(--primary)',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite'
                    }} />
                    <p className="text-muted">Analyzing Wafer Data...</p>
                </div>
            )}

            {data && !isLoading && (
                <div ref={dashboardRef} style={{ background: 'var(--bg-dark)', padding: '1rem', borderRadius: '12px' }}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--primary)' }}>
                            Wafer ID: {data.waferId}
                        </h2>
                    </div>

                    <YieldSummary data={data} />

                    <div className="dashboard-grid">
                        <div className="col-span-8">
                            <BinParetoChart data={data} />
                        </div>
                        <div className="col-span-4">
                            <WaferMap data={data} />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
