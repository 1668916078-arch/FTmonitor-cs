import React from 'react';
import type { ProcessedData } from '../utils/dataProcessor';
import { Cpu, CheckCircle, Percent } from 'lucide-react';

interface YieldSummaryProps {
    data: ProcessedData;
}

export const YieldSummary: React.FC<YieldSummaryProps> = ({ data }) => {
    return (
        <div className="summary-cards animate-fade-in">
            <div className="card stat-card">
                <div className="stat-icon blue">
                    <Cpu size={24} />
                </div>
                <div className="stat-info">
                    <div className="stat-value">{data.totalTested.toLocaleString()}</div>
                    <div className="stat-label">Total Tested Dies</div>
                </div>
            </div>

            <div className="card stat-card">
                <div className="stat-icon green">
                    <CheckCircle size={24} />
                </div>
                <div className="stat-info">
                    <div className="stat-value">{data.passCount.toLocaleString()}</div>
                    <div className="stat-label">Pass Dies</div>
                </div>
            </div>

            <div className="card stat-card">
                <div className="stat-icon purple">
                    <Percent size={24} />
                </div>
                <div className="stat-info">
                    <div className="stat-value">
                        {data.yieldPercent.toFixed(2)}%
                    </div>
                    <div className="stat-label">Yield Percent</div>
                </div>
            </div>
        </div>
    );
};
