import dotenv from 'dotenv';
dotenv.config();

export const appConfig = {
  port: parseInt(process.env.PORT || '4000', 10),
  packageJsonPath: process.env.PACKAGE_JSON_PATH || './package.json',
  scanStatePath: process.env.SCAN_STATE_PATH || './scan-state.json',
  pollIntervalMs: parseInt(process.env.POLL_INTERVAL_MS || '30000', 10),
  slack: {
    token: process.env.SLACK_BOT_TOKEN || '',
    userId: process.env.SLACK_USER_ID || '',
  },
  osv: {
    baseUrl: process.env.OSV_API_BASE || 'https://api.osv.dev/v1',
  },
} as const;
