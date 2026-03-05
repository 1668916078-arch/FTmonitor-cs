import { useState } from 'react';
import { mockFATickets, type FATicket } from '../utils/mockData';
import { Search, Filter, ExternalLink, AlertTriangle } from 'lucide-react';

export function FATracker() {
    const [tickets] = useState<FATicket[]>(mockFATickets);
    const [search, setSearch] = useState('');

    const filteredTickets = tickets.filter(t =>
        t.waferId.toLowerCase().includes(search.toLowerCase()) ||
        t.phenomenon.toLowerCase().includes(search.toLowerCase()) ||
        t.rootCause.toLowerCase().includes(search.toLowerCase())
    );

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Open': return '#ef4444';
            case 'Analyzing': return '#f59e0b';
            case 'Closed': return '#10b981';
            default: return 'var(--text-muted)';
        }
    };

    return (
        <div className="animate-fade-in" style={{ padding: '0.5rem' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.75rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                    FA/RMA Tracker
                </h1>
                <p style={{ color: 'var(--text-muted)' }}>Track Failure Analysis tickets and search history knowledge base</p>
            </div>

            <div className="card" style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div style={{ position: 'relative', flex: 1 }}>
                        <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            placeholder="Search by Wafer ID, Phenomenon or Root Cause..."
                            className="btn-secondary"
                            style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 2.5rem', outline: 'none', textAlign: 'left', cursor: 'text' }}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <button className="btn btn-secondary">
                        <Filter size={18} />
                        Filters
                    </button>
                    <button className="btn btn-primary">
                        + New Ticket
                    </button>
                </div>
            </div>

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Ticket ID</th>
                            <th>Date</th>
                            <th>Wafer ID / Bin</th>
                            <th>Phenomenon</th>
                            <th>Root Cause</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredTickets.map(ticket => (
                            <tr key={ticket.id}>
                                <td style={{ fontWeight: 700, color: 'var(--primary)' }}>{ticket.id}</td>
                                <td style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{ticket.date}</td>
                                <td>
                                    <div style={{ fontWeight: 600 }}>{ticket.waferId}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{ticket.bin}</div>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <AlertTriangle size={14} style={{ color: 'var(--warning)' }} />
                                        {ticket.phenomenon}
                                    </div>
                                </td>
                                <td style={{ fontStyle: ticket.rootCause === 'TBD' ? 'italic' : 'normal' }}>
                                    {ticket.rootCause}
                                </td>
                                <td>
                                    <div style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.375rem',
                                        padding: '2px 8px',
                                        borderRadius: '4px',
                                        fontSize: '0.7rem',
                                        fontWeight: 600,
                                        backgroundColor: `${getStatusColor(ticket.status)}20`,
                                        color: getStatusColor(ticket.status),
                                        border: `1px solid ${getStatusColor(ticket.status)}40`
                                    }}>
                                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: getStatusColor(ticket.status) }}></span>
                                        {ticket.status}
                                    </div>
                                </td>
                                <td>
                                    <button className="btn-secondary" style={{ padding: '0.4rem', borderRadius: '4px' }}>
                                        <ExternalLink size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {filteredTickets.length === 0 && (
                            <tr>
                                <td colSpan={7} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                                    No FA tickets found matching your search.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className="card">
                    <h3 className="card-title">Top Failure Modes (MTD)</h3>
                    <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                        [ Failure Mode Distribution Chart ]
                    </div>
                </div>
                <div className="card">
                    <h3 className="card-title">Open Ticket Aging</h3>
                    <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                        [ Cycle Time Analytic Chart ]
                    </div>
                </div>
            </div>
        </div>
    );
}
