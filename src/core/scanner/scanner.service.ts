import fs from 'fs';
import axios from 'axios';
import { appConfig } from '../../config/appConfig';
import { logger } from '../utils/logger';
import { FileStorage } from '../storage/fileStorage';
import { BatchResult, BulkPackageQuery, OsvVulnerability, PackageMap, PackageQuery, PackageScanResult, ScanState, Vuln } from '../storage/types';

function readPackagesFromPackageJson(packageJsonPath: string): PackageMap {
  const raw = fs.readFileSync(packageJsonPath, 'utf-8');
  const pkg = JSON.parse(raw);
  const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
  return deps;
}

export async function queryOsv(name: string, version: string): Promise<OsvVulnerability[]> {
  const url = `${appConfig.osv.baseUrl}/query`;
  const body = { package: { name, ecosystem: 'npm' }, version };
  const { data } = await axios.post(url, body);
  return data.vulns || [];
}

async function batchQueryOsv(payload: BulkPackageQuery): Promise<BatchResult[]> {
  try {
    const response = await axios.post("https://api.osv.dev/v1/querybatch", payload);
    return response.data.results;
  } catch (err) {
    logger.error("OSV batch query failed", err);
    throw err;
  }
}

function computeRemediation(vuln: OsvVulnerability, currentVersion: string): string | undefined {
  // Find the first fixed version mentioned in any affected range
  const fixed: string[] = [];
  vuln.affected?.forEach(a => {
    a.ranges?.forEach(r => {
      r.events.forEach(e => {
        if (e.fixed) fixed.push(e.fixed);
      });
    });
  });
  if (fixed.length) {
    const unique = Array.from(new Set(fixed));
    return `Upgrade ${vuln.affected?.[0]?.package?.name} to a safe version (e.g., ${unique[0]} or later). Current: ${currentVersion}`;
  }
  return undefined;
}

export class ScannerService {
  private storage: FileStorage;
  private state: ScanState;

  constructor(storage: FileStorage) {
    this.storage = storage;
    this.state = storage.load();
  }

  private diffPackages(current: PackageMap): PackageQuery[] {
    const changed: { name: string; version: string }[] = [];

    for (const [name, version] of Object.entries(current)) {
      const prev = this.state.packages[name];
      if (!prev || prev.version !== version) {
        changed.push({ name, version });
      }
    }

    return changed;
  }



  async scanUpdatedPackages(packageJsonPath: string): Promise<PackageScanResult[]> {
    const current = readPackagesFromPackageJson(packageJsonPath);
    const toScan = this.diffPackages(current);
    logger.info(`Found ${toScan.length} new/updated packages to scan.`);

    if (toScan.length === 0) {
      this.state.lastPollAt = new Date().toISOString();
      this.storage.save(this.state);
      return [];
    }


    const payload = toOsvBatchPayload(
      toScan.map(({ name, version }) => ({ name, version }))
    );

    try {
      const batchPackagesOsvResult: BatchResult[] = await batchQueryOsv(payload);
      const results: PackageScanResult[] = [];

      batchPackagesOsvResult.forEach((result: BatchResult, i: number) => {
        const { name, version } = toScan[i];
        const scannedAt = new Date().toISOString();

        const vulns: Vuln[] = result.vulns || [];
        const withRemediation = vulns.map(v => ({
          ...v,
          remediation: computeRemediation(v, version),
        }));

        results.push({
          name,
          version,
          vulnerabilities: vulns,
          scannedAt,
          remediation: withRemediation.find(v => v.remediation)?.remediation,
        });

        this.state.packages[name] = { name, version, lastScannedAt: scannedAt };
      });

      this.state.lastPollAt = new Date().toISOString();
      this.storage.save(this.state);
      return results;
    } catch (err) {
      logger.error("OSV batch query failed", err);
      throw err;
    }
  }


  getState(): ScanState {
    return this.state;
  }
}


export function toOsvBatchPayload(packages: PackageQuery[]): BulkPackageQuery {
  return {
    queries: packages.map(pkg => ({
      package: { name: pkg.name, ecosystem: "npm" },
      version: pkg.version,
    })),
  };
}