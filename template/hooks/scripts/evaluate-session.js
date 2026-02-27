const { getSessionsDir, ensureDir, appendFile, log } = require('./lib/utils');
const { parseTranscript } = require('./lib/transcript-parser');
const path = require('path');

function main() {
  let transcriptPath = process.env.CLAUDE_TRANSCRIPT_PATH;

  if (!transcriptPath) {
    try {
      let input = '';
      const fd = require('fs').openSync('/dev/stdin', 'r');
      const buf = Buffer.alloc(65536);
      let bytesRead;
      while ((bytesRead = require('fs').readSync(fd, buf, 0, buf.length)) > 0) {
        input += buf.slice(0, bytesRead).toString();
        if (input.length > 1024 * 1024) break;
      }
      require('fs').closeSync(fd);
      if (input.trim()) {
        const parsed = JSON.parse(input);
        transcriptPath = parsed.transcript_path;
      }
    } catch {}
  }

  if (!transcriptPath) return;

  const data = parseTranscript(transcriptPath);

  const observation = {
    timestamp: new Date().toISOString(),
    type: 'session_summary',
    totalToolUses: data.totalToolUses,
    toolCounts: data.toolCounts,
    filesModified: [...data.filesModified].slice(0, 50),
    errorCount: data.errorPatterns.length,
    errors: data.errorPatterns.slice(0, 5)
  };

  const sessionsDir = getSessionsDir();
  ensureDir(sessionsDir);
  appendFile(
    path.join(sessionsDir, 'observations.jsonl'),
    JSON.stringify(observation) + '\n'
  );

  log(`Session: ${data.totalToolUses} tool uses, ${data.filesModified.size} files, ${data.errorPatterns.length} errors`);
}

main();
