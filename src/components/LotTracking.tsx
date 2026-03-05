import { useState } from 'react';
import { mockLots, mockQualTests, type Lot } from '../utils/mockData';
import { AlertCircle, Clock, User } from 'lucide-react';
import './LotTracking.css';

const STAGES = ['Tape Out', 'Fab', 'CP', 'Package', 'FT', 'Qual'];

export function LotTracking() {
    const [lots] = useState<Lot[]>(mockLots);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Hold': return 'var(--danger)';
            case 'Priority': return 'var(--warning)';
            case 'Released': return 'var(--success)';
            default: return 'var(--primary)';
        }
    };

    return (
        <div className="animate-fade-in" style={{ padding: '0.5rem' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.75rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                    Engineering Lot Tracking
                </h1>
                <p style={{ color: 'var(--text-muted)' }}>Monitor WIP and Qual progress across major manufacturing stages</p>
            </div>

            <div className="kanban-board">
                {STAGES.map(stage => (
                    <div key={stage} className="kanban-column">
                        <h3 className="column-header">
                            {stage}
                            <span className="count">{lots.filter(l => l.stage === stage).length}</span>
                        </h3>
                        <div className="column-content">
                            {lots.filter(l => l.stage === stage).map(lot => (
                                <div key={lot.id} className={`lot-card ${lot.status === 'Hold' ? 'on-hold' : ''}`}>
                                    <div className="lot-header">
                                        <span className="lot-name">{lot.name}</span>
                                        <span className="status-badge" style={{ backgroundColor: getStatusColor(lot.status) }}>
                                            {lot.status}
                                        </span>
                                    </div>
                                    <div className="lot-body">
                                        <p className="product-info">{lot.product}</p>
                                        {lot.status === 'Hold' && (
                                            <div className="hold-alert">
                                                <AlertCircle size={14} />
                                                <span>{lot.holdReason}</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="lot-footer">
                                        <div className="footer-item">
                                            <User size={12} />
                                            <span>{lot.owner}</span>
                                        </div>
                                        <div className="footer-item">
                                            <Clock size={12} />
                                            <span>{lot.eta}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ marginTop: '3rem' }}>
                <h2 className="section-title">Reliability (Qual) Countdown</h2>
                <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Lot ID</th>
                                <th>Test Name</th>
                                <th>Start Time</th>
                                <th>Target (Hrs)</th>
                                <th>Progress (%)</th>
                                <th>Remaining</th>
                                <th>Readout Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockQualTests.map(test => {
                                const startTime = new Date(test.startTime).getTime();
                                const now = new Date('2026-03-05 17:00').getTime();
                                const elapsed = (now - startTime) / (1000 * 60 * 60);
                                const progress = Math.min(100, (elapsed / test.hoursRequired) * 100);
                                const remaining = Math.max(0, test.hoursRequired - elapsed);

                                return (
                                    <tr key={test.id}>
                                        <td style={{ fontWeight: 600 }}>{test.lotId}</td>
                                        <td><span className="badge-outline">{test.testName}</span></td>
                                        <td>{test.startTime}</td>
                                        <td>{test.hoursRequired}h</td>
                                        <td style={{ width: '150px' }}>
                                            <div className="progress-bar-container">
                                                <div className="progress-bar" style={{ width: `${progress}%` }}></div>
                                            </div>
                                            <span className="text-xs text-muted" style={{ fontSize: '0.75rem' }}>{(progress).toFixed(1)}%</span>
                                        </td>
                                        <td style={{ color: remaining < 48 ? 'var(--warning)' : 'inherit' }}>
                                            {remaining.toFixed(0)}h
                                        </td>
                                        <td>{new Date(startTime + test.hoursRequired * 3600 * 1000).toLocaleDateString()}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
