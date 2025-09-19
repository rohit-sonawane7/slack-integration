import { Request, Response } from 'express';
import { appConfig } from '../../config/appConfig';
import { FileStorage } from '../../core/storage/fileStorage';
import { ScannerService } from '../../core/scanner/scanner.service';
import { logger } from '../../core/utils/logger';
import { notifySlack } from '../../core/notifications/slack.service';

const storage = new FileStorage(appConfig.scanStatePath);
const scanner = new ScannerService(storage);


export const triggerScan = async (_req: Request, res: Response) => {
  const results = await scanner.scanUpdatedPackages(appConfig.packageJsonPath);
  await notifySlack(results);
  if (results.length === 0) {
    return res.json({ message: 'No changes detected', results: [] });
  }
  res.json({ message: 'Scan complete', results });
};

export const getScanState = async (_req: Request, res: Response) => {
  res.json(scanner.getState());
};

export const health = async (_req: Request, res: Response) => {
  res.json({ ok: true, time: new Date().toISOString() });
};
