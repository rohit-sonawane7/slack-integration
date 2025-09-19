import app from './app';
import { appConfig } from './config/appConfig';
import { logger } from './core/utils/logger';
import { FileStorage } from './core/storage/fileStorage';
import { ScannerService } from './core/scanner/scanner.service';
import { notifySlack } from './core/notifications/slack.service';

const server = app.listen(appConfig.port, () => {
  logger.info(`Server running on http://localhost:${appConfig.port}`);
});

// polling mechanism
const storage = new FileStorage(appConfig.scanStatePath);
const scanner = new ScannerService(storage);

setInterval(async () => {
  const currentTime = new Date().toLocaleString();
  try {
    logger.info(`Scanning Updated Packages - CURRENT_TIME | ${currentTime}`);
    const results = await scanner.scanUpdatedPackages(appConfig.packageJsonPath);
    logger.info(`Scanning Updated Packages - results | ${results}`);
    await notifySlack(results);
  } catch (err) {
    logger.error(`Error while scanning updated packages - CURRENT_TIME | ${currentTime} | ${err}`);
  }
}, appConfig.pollIntervalMs);

process.on('SIGINT', () => {
  server.close(() => process.exit(0));
});
