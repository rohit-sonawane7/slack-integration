import fs from 'fs';
import path from 'path';
import { logger } from '../utils/logger';
import { ScanState } from './types';

export class FileStorage {
  private filePath: string;

  constructor(filePath: string) {
    this.filePath = path.resolve(filePath);
  }

  load(): ScanState {
    try {
      if (!fs.existsSync(this.filePath)) {
        return { packages: {} };
      }
      const raw = fs.readFileSync(this.filePath, 'utf-8');
      return JSON.parse(raw) as ScanState;
    } catch (err) {
      logger.error('Failed to load scan state:', err);
      return { packages: {} };
    }
  }

  save(state: ScanState) {
    try {
      fs.writeFileSync(this.filePath, JSON.stringify(state, null, 2), 'utf-8');
    } catch (err) {
      logger.error('Failed to save scan state:', err);
    }
  }
}
