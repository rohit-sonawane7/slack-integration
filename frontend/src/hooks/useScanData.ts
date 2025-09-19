import { useEffect, useState } from 'react';
import { getScanState, triggerScan } from '../services/api';
import { ScanState } from '../types';

export function useScanData() {
  const [state, setState] = useState<ScanState | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function refresh() {
    try {
      setLoading(true);
      setError(null);
      const data = await getScanState();
      setState(data);
    } catch (e: any) {
      setError(e?.message || 'Failed to fetch');
    } finally {
      setLoading(false);
    }
  }

  async function scanNow() {
    setLoading(true);
    try {
      await triggerScan();
      await refresh();
    } catch (e: any) {
      setError(e?.message || 'Scan failed');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  return { state, loading, error, refresh, scanNow };
}
