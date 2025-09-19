import { WebClient } from "@slack/web-api";
import { PackageScanResult } from "../storage/types";
import { appConfig } from '../../config/appConfig';
import { logger } from "../utils/logger";

const slackClient = new WebClient(appConfig.slack.token);

export async function notifySlack(message: PackageScanResult[]) {
  const formatMessage: string = formatVulnMessage(message);

  try {
    await slackClient.chat.postMessage({
      channel: appConfig.slack.userId,
      text: formatMessage,
    });
  } catch (err) {
    logger.error("Slack notification failed:", err);
  }
}



function formatVulnMessage(messages: PackageScanResult[]): string {
  let message = "📦 Dependency Vulnerability Report\n\n";
  message += `Scanned at: ${new Date().toLocaleString()}\n\n`;

  if (!messages || messages.length === 0) {
    message += `✅ No new or updated packages since the last scan.`;
  } else {
    for (let index = 0; index < messages.length; index++) {
      let vulMessage = messages[index];
      if (vulMessage.vulnerabilities && vulMessage.vulnerabilities.length > 0) {
        message += `🔴 ${vulMessage.name}@${vulMessage.version}\n`;
        for (const vuln of vulMessage.vulnerabilities) {
          message += `   • ${vuln.id} (last modified: ${new Date(vuln.modified).toLocaleString()})\n`;
        }
      } else {
        message += `🟢 ${vulMessage.name}@${vulMessage.version} → No known vulnerabilities\n`;
      }
      message += "\n";

    }
  }
  return message.trim();
}