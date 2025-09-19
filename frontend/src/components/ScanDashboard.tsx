import React from 'react';
import ScanSummary from './ScanSummary';
import ScanTable from './ScanTable';
import { useScanData } from '../hooks/useScanData';

const ScanDashboard: React.FC = () => {
  const { state, loading, error, scanNow } = useScanData();
  return (
    <div style={{ maxWidth: 1000, margin: '24px auto', padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>OSV → Slack Integration Dashboard</h1>
        <button onClick={scanNow} disabled={loading} style={{ padding: '8px 16px', borderRadius: 8 }}>
          {loading ? 'Scanning...' : 'Scan Now'}
        </button>
      </div>
      {error && <div style={{ color: 'red', marginBottom: 12 }}>{error}</div>}
      <ScanSummary total={state ? Object.keys(state.packages).length : 0} updatedAt={state?.lastPollAt} />
      <div style={{ height: 16 }} />
      <ScanTable state={state || null} />
    </div>
  );
};

export default ScanDashboard;
