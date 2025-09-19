import React from 'react';
import { ScanState } from '../types';

type Props = { state: ScanState | null };

const ScanTable: React.FC<Props> = ({ state }) => {
  const rows = state ? Object.values(state.packages) : [];
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Package</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Version</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Last Scanned</th>
            {/* <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Vulnerabilities</th> */}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>{r.name}</td>
              <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>{r.version}</td>
              <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>{r.lastScannedAt}</td>
              {/* <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>{r.}</td> */}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ScanTable;
