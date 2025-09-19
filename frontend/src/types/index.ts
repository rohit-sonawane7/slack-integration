export interface PackageIndexEntry {
  name: string;
  version: string;
  lastScannedAt: string;
  lastNotifiedAt?: string;
}

export interface ScanState {
  packages: Record<string, PackageIndexEntry>;
  lastPollAt?: string;
}
