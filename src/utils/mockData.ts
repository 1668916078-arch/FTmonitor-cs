export interface Lot {
    id: string;
    name: string;
    product: string;
    stage: 'Tape Out' | 'Fab' | 'CP' | 'Package' | 'FT' | 'Qual';
    status: 'Normal' | 'Hold' | 'Released' | 'Priority';
    holdReason?: string;
    owner: string;
    eta: string;
}

export interface QualTest {
    id: string;
    lotId: string;
    testName: string;
    startTime: string;
    hoursRequired: number;
}

export interface FATicket {
    id: string;
    waferId: string;
    bin: string;
    phenomenon: string;
    rootCause: string;
    status: 'Open' | 'Analyzing' | 'Closed';
    date: string;
}

export const mockLots: Lot[] = [
    { id: 'L1', name: 'LOT_A123', product: '176L_TLC', stage: 'Qual', status: 'Normal', owner: 'Zhang San', eta: '2026-04-12' },
    { id: 'L2', name: 'LOT_B456', product: '232L_QLC', stage: 'CP', status: 'Hold', holdReason: 'Low Yield Bin 7', owner: 'Li Si', eta: '2026-03-20' },
    { id: 'L3', name: 'LOT_C789', product: '176L_TLC', stage: 'Fab', status: 'Priority', owner: 'Wang Wu', eta: '2026-05-01' },
    { id: 'L4', name: 'LOT_D012', product: '232L_TLC', stage: 'FT', status: 'Normal', owner: 'Zhao Liu', eta: '2026-03-15' },
    { id: 'L5', name: 'LOT_E345', product: '16L_SLC', stage: 'Package', status: 'Normal', owner: 'Sun Qi', eta: '2026-03-25' },
    { id: 'L6', name: 'LOT_F678', product: '232L_QLC', stage: 'Tape Out', status: 'Normal', owner: 'Zhou Ba', eta: '2026-06-10' },
];

export const mockQualTests: QualTest[] = [
    { id: 'Q1', lotId: 'LOT_A123', testName: 'HTOL', startTime: '2026-03-01 08:00', hoursRequired: 1000 },
    { id: 'Q2', lotId: 'LOT_A123', testName: 'bHAST', startTime: '2026-03-03 14:00', hoursRequired: 168 },
    { id: 'Q3', lotId: 'LOT_D012', testName: 'TC', startTime: '2026-03-04 10:00', hoursRequired: 500 },
];

export const mockFATickets: FATicket[] = [
    { id: 'FA-001', waferId: 'W_0921', bin: 'Bin 12', phenomenon: 'Corner leakage', rootCause: 'STI stress', status: 'Analyzing', date: '2026-02-28' },
    { id: 'FA-002', waferId: 'W_0884', bin: 'Bin 7', phenomenon: 'Program fail', rootCause: 'Tungsten residue', status: 'Open', date: '2026-03-01' },
    { id: 'FA-003', waferId: 'W_0712', bin: 'Bin 5', phenomenon: 'Erase timeout', rootCause: 'Control gate short', status: 'Closed', date: '2026-02-15' },
];
