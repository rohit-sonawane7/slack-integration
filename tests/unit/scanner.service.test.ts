import fs from 'fs';
import path from 'path';
import axios from 'axios';
import { FileStorage } from '../../src/core/storage/fileStorage';
import { ScannerService } from '../../src/core/scanner/scanner.service';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

const tmpPkg = path.join(__dirname, '../mocks/samplePackages.json');
const tmpState = path.join(__dirname, '../mocks/state.json');

describe('ScannerService', () => {
  beforeEach(() => {
    if (fs.existsSync(tmpState)) fs.unlinkSync(tmpState);
  });

  it('scans new packages and stores state', async () => {
    const mockOsvQueryResult = {
      data: {
        results: [
          {},
          {},
          {
            "vulns": [
              {
                "id": "GHSA-8hc4-vh64-cxmj",
                "modified": "2024-08-13T19:53:23Z"
              },
              {
                "id": "GHSA-jr5f-v2jv-69x6",
                "modified": "2025-03-28T14:57:51Z"
              }
            ]
          }]
      }
    }
    mockedAxios.post.mockResolvedValueOnce(mockOsvQueryResult);

    const storage = new FileStorage(tmpState);
    const scanner = new ScannerService(storage);
    const res = await scanner.scanUpdatedPackages(tmpPkg);
    expect(res.length).toBeGreaterThan(0);
    const state = storage.load();
    expect(Object.keys(state.packages).length).toBeGreaterThan(0);
  });
});
