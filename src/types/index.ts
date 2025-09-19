export interface SlackMessageAttachment {
  title: string;
  text: string;
  url?: string;
}

export interface SlackNotification {
  packageName: string;
  version: string;
  summary: string;
  items: { id: string; summary?: string; remediation?: string }[];
  scannedAt: string;
}
