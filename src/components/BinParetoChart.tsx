import React from 'react';
import {
    ComposedChart,
    Bar,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Cell
} from 'recharts';
import type { ProcessedData } from '../utils/dataProcessor';
import { BarChart3 } from 'lucide-react';

interface BinParetoChartProps {
    data: ProcessedData;
}

export const BinParetoChart: React.FC<BinParetoChartProps> = ({ data }) => {
    // Take Top 10 fails to keep it readable, and group remainder into "Others" if needed.
    // For MVP, just slicing to top 15 fails is usually enough for a Pareto.
    const chartData = data.paretoData.slice(0, 15).map(item => ({
        name: `Bin ${item.bin}`,
        count: item.count,
        yieldLoss: parseFloat(item.yieldLoss.toFixed(2)),
        cumulativeYieldLoss: parseFloat(item.cumulativeYieldLoss.toFixed(2))
    }));

    const colors = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#6366f1', '#14b8a6'];

    return (
        <div className="card animate-fade-in h-full">
            <h2 className="card-title">
                <BarChart3 size={20} className="text-primary" />
                Bin Pareto Chart (Top Fails)
            </h2>
            <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart
                        data={chartData}
                        margin={{ top: 20, right: 20, bottom: 20, left: 0 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                        <XAxis
                            dataKey="name"
                            stroke="#94a3b8"
                            tick={{ fill: '#94a3b8', fontSize: 12 }}
                            axisLine={{ stroke: '#334155' }}
                            tickLine={{ stroke: '#334155' }}
                        />
                        <YAxis
                            yAxisId="left"
                            stroke="#94a3b8"
                            tick={{ fill: '#94a3b8', fontSize: 12 }}
                            axisLine={{ stroke: '#334155' }}
                            tickLine={{ stroke: '#334155' }}
                            label={{ value: 'Die Count', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }}
                        />
                        <YAxis
                            yAxisId="right"
                            orientation="right"
                            stroke="#818cf8"
                            tick={{ fill: '#818cf8', fontSize: 12 }}
                            axisLine={{ stroke: '#334155' }}
                            tickLine={{ stroke: '#334155' }}
                            label={{ value: 'Cumulative Loss (%)', angle: 90, position: 'insideRight', fill: '#818cf8', fontSize: 12 }}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc', borderRadius: '8px' }}
                            itemStyle={{ color: '#f8fafc' }}
                        />
                        <Legend wrapperStyle={{ paddingTop: '20px' }} />

                        <Bar yAxisId="left" dataKey="count" name="Fail Count" radius={[4, 4, 0, 0]}>
                            {chartData.map((_entry, index) => (
                                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                            ))}
                        </Bar>
                        <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="cumulativeYieldLoss"
                            name="Cumulative Loss %"
                            stroke="#818cf8"
                            strokeWidth={3}
                            dot={{ r: 4, strokeWidth: 2, fill: '#1e293b' }}
                            activeDot={{ r: 6, fill: '#818cf8', stroke: '#fff' }}
                        />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
