const { getSessionsDir, ensureDir, appendFile, readFile, writeFile, getDateTimeString, getSessionIdShort, findFiles, log } = require('./lib/utils');
const path = require('path');
const fs = require('fs');

function main() {
  const sessionsDir = getSessionsDir();
  ensureDir(sessionsDir);

  const timestamp = getDateTimeString();
  const sessionId = getSessionIdShort();

  // Log compaction event
  const logFile = path.join(sessionsDir, 'compaction-log.txt');
  appendFile(logFile, `${timestamp} | session-${sessionId} | context compacted\n`);

  // Update active session file
  const date = new Date().toISOString().split('T')[0];
  const sessionFiles = findFiles(sessionsDir, new RegExp(`${date}.*session\\.tmp$`), { recursive: false });
  if (sessionFiles.length > 0) {
    sessionFiles.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
    appendFile(sessionFiles[0], `\n\n--- Compaction at ${timestamp} ---\n`);
  }

  log(`Compaction logged at ${timestamp}`);
}

main();
