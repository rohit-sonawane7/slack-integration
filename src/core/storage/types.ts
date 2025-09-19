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

export interface OsvVulnerability {
  id: string;
  modified: string;
  summary?: string;
  details?: string;
  severity?: { type: string; score: string }[];
  references?: { type?: string; url: string }[];
  affected?: Array<{
    package: { ecosystem: string; name: string };
    ranges?: Array<{ type: string; events: Array<{ introduced?: string; fixed?: string }> }>;
    versions?: string[];
  }>;
}

export interface PackageScanResult {
  name: string;
  version: string;
  vulnerabilities: OsvVulnerability[];
  scannedAt: string;
  remediation?: string;
}

export interface Vuln {
  id: string;
  modified: string;
};

export type PackageMap = Record<string, string>;

export interface PackageQuery {
  name: string;
  version: string;
}

export interface BulkPackageQuery {
  queries: SubPackageQuery[]
}

export type SubPackageQuery = {
  package: {
    name: string;
    ecosystem: string;
  },
  version: string
}

export type BatchResult = {
  vulns: Vuln[]
}