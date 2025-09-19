import React from 'react';

type Props = { total: number; updatedAt?: string };

const ScanSummary: React.FC<Props> = ({ total, updatedAt }) => {
  return (
    <div style={{ padding: 16, borderRadius: 12, boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
      <h2>Summary</h2>
      <p>Tracked packages: <strong>{total}</strong></p>
      <p>Last poll: <strong>{updatedAt || '—'}</strong></p>
    </div>
  );
};

export default ScanSummary;
