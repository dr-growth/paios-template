const { getSessionsDir, ensureDir, readFile, writeFile, getDateString, getTimeString, getSessionIdShort, log } = require('./lib/utils');
const { parseTranscript } = require('./lib/transcript-parser');
const path = require('path');

function main() {
  const sessionsDir = getSessionsDir();
  ensureDir(sessionsDir);

  const sessionId = getSessionIdShort();
  const date = getDateString();
  const sessionFile = path.join(sessionsDir, `${date}-${sessionId}-session.tmp`);

  // Try to get transcript
  let transcriptData = null;
  const transcriptPath = process.env.CLAUDE_TRANSCRIPT_PATH;

  if (transcriptPath) {
    transcriptData = parseTranscript(transcriptPath);
  } else {
    // Try reading from stdin
    try {
      let input = '';
      const chunks = [];
      const fd = require('fs').openSync('/dev/stdin', 'r');
      const buf = Buffer.alloc(65536);
      let bytesRead;
      while ((bytesRead = require('fs').readSync(fd, buf, 0, buf.length)) > 0) {
        input += buf.slice(0, bytesRead).toString();
        if (input.length > 1024 * 1024) break; // 1MB limit
      }
      require('fs').closeSync(fd);
      if (input.trim()) {
        const parsed = JSON.parse(input);
        if (parsed.transcript_path) {
          transcriptData = parseTranscript(parsed.transcript_path);
        }
      }
    } catch {}
  }

  // Build summary
  let summary = `## Session Summary\n`;
  summary += `Date: ${date}\nTime: ${getTimeString()}\n\n`;

  if (transcriptData) {
    if (transcriptData.userMessages.length > 0) {
      summary += `### Tasks\n`;
      const recent = transcriptData.userMessages.slice(-10);
      for (const msg of recent) {
        summary += `- ${msg.replace(/\n/g, ' ').slice(0, 100)}\n`;
      }
      summary += '\n';
    }

    if (transcriptData.filesModified.size > 0) {
      summary += `### Files Modified\n`;
      for (const f of [...transcriptData.filesModified].slice(0, 20)) {
        summary += `- ${f}\n`;
      }
      summary += '\n';
    }

    const tools = Object.entries(transcriptData.toolCounts).sort((a, b) => b[1] - a[1]);
    if (tools.length > 0) {
      summary += `### Tools Used\n`;
      for (const [tool, count] of tools.slice(0, 10)) {
        summary += `- ${tool}: ${count}\n`;
      }
      summary += '\n';
    }

    summary += `Stats: ${transcriptData.userMessages.length} messages, ${transcriptData.totalToolUses} tool uses\n`;
  }

  // Update or create session file
  const existing = readFile(sessionFile);
  if (existing) {
    writeFile(sessionFile, existing + '\n---\n\n' + summary);
  } else {
    const template = `# Session: ${date}\n\nStarted: ${getTimeString()}\n\n---\n\n${summary}`;
    writeFile(sessionFile, template);
  }

  log(`Session state saved to ${sessionFile}`);
}

main();
