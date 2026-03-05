import { useState } from 'react';
import { FileDown, Layout, FileBarChart, Check } from 'lucide-react';

export function ReportGenerator() {
    const [selectedTemplate, setSelectedTemplate] = useState('NPI_Summary');
    const [selectedSections, setSelectedSections] = useState(['Pareto', 'WaferMap', 'BinSummary']);

    const templates = [
        { id: 'NPI_Summary', name: 'NPI Stage Summary', icon: <Layout size={20} /> },
        { id: 'Weekly_Yield', name: 'Weekly Yield Report', icon: <FileBarChart size={20} /> },
        { id: 'Low_Yield_Hold', name: 'Low Yield Hold Disposition', icon: <FileDown size={20} /> },
    ];

    const sections = [
        { id: 'Pareto', name: 'Bin Pareto Chart' },
        { id: 'WaferMap', name: 'Wafer Spatial Map' },
        { id: 'BinSummary', name: 'Bin Value Summary Table' },
        { id: 'ProcessParams', name: 'Process Trend Data' },
    ];

    const toggleSection = (id: string) => {
        setSelectedSections(prev =>
            prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
        );
    };

    return (
        <div className="animate-fade-in" style={{ padding: '0.5rem' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.75rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                    Automated Reporting
                </h1>
                <p style={{ color: 'var(--text-muted)' }}>Generate standardized PE reports in seconds</p>
            </div>

            <div className="dashboard-grid">
                <div className="col-span-4">
                    <h3 className="section-title">1. Select Template</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {templates.map(t => (
                            <div
                                key={t.id}
                                className="card"
                                style={{
                                    cursor: 'pointer',
                                    borderColor: selectedTemplate === t.id ? 'var(--primary)' : 'var(--border-color)',
                                    backgroundColor: selectedTemplate === t.id ? 'rgba(99, 102, 241, 0.05)' : 'var(--bg-card)'
                                }}
                                onClick={() => setSelectedTemplate(t.id)}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div className={`stat-icon ${selectedTemplate === t.id ? 'blue' : ''}`} style={{
                                        width: '40px',
                                        height: '40px',
                                        backgroundColor: selectedTemplate === t.id ? 'rgba(59, 130, 246, 0.2)' : 'rgba(148, 163, 184, 0.1)',
                                        color: selectedTemplate === t.id ? '#3b82f6' : 'var(--text-muted)'
                                    }}>
                                        {t.icon}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 600 }}>{t.name}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Standard configuration</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <h3 className="section-title" style={{ marginTop: '2rem' }}>2. Data Injection</h3>
                    <div className="card">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {sections.map(s => (
                                <div
                                    key={s.id}
                                    style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
                                    onClick={() => toggleSection(s.id)}
                                >
                                    <div style={{
                                        width: '18px',
                                        height: '18px',
                                        border: '1px solid var(--border-color)',
                                        borderRadius: '4px',
                                        backgroundColor: selectedSections.includes(s.id) ? 'var(--primary)' : 'transparent',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        {selectedSections.includes(s.id) && <Check size={12} color="white" />}
                                    </div>
                                    <span style={{ fontSize: '0.9rem', color: selectedSections.includes(s.id) ? 'var(--text-main)' : 'var(--text-muted)' }}>
                                        {s.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="col-span-8">
                    <h3 className="section-title">Report Preview</h3>
                    <div className="card" style={{ height: '600px', display: 'flex', flexDirection: 'column', padding: '2rem', borderStyle: 'dashed', background: 'rgba(30, 41, 59, 0.5)' }}>
                        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{templates.find(t => t.id === selectedTemplate)?.name}</h2>
                            <p style={{ color: 'var(--text-muted)' }}>Wafer: W_20260305_EXP | Generated: {new Date().toLocaleDateString()}</p>
                        </div>

                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem', overflowY: 'auto', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '8px', background: 'rgba(0,0,0,0.1)' }}>
                            {selectedSections.map(sid => (
                                <div key={sid} style={{ background: 'var(--bg-dark)', borderRadius: '8px', padding: '2rem', border: '1px solid var(--border-color)', minHeight: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderStyle: 'dotted' }}>
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{sections.find(s => s.id === sid)?.name} Injection Point</span>
                                </div>
                            ))}
                        </div>

                        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'flex-end', gap: '1rem', paddingTop: '2rem' }}>
                            <button className="btn btn-secondary">Preview PDF</button>
                            <button className="btn btn-primary">
                                <FileDown size={18} />
                                Export to PPT
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
