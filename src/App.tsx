import { useState } from 'react';
import { Layout } from './components/Layout';
import { YieldDashboard } from './components/YieldDashboard';
import { LotTracking } from './components/LotTracking';
import { ReportGenerator } from './components/ReportGenerator';
import { FATracker } from './components/FATracker';

import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <div style={{ minHeight: '100%', paddingBottom: '2rem' }}>
        {activeTab === 'dashboard' && <YieldDashboard />}
        {activeTab === 'tracking' && <LotTracking />}
        {activeTab === 'reports' && <ReportGenerator />}
        {activeTab === 'fa' && <FATracker />}
      </div>
    </Layout>
  );
}

export default App;
