const fs = require('fs');

function parseTranscript(transcriptPath) {
  const result = {
    userMessages: [],
    toolCounts: {},
    filesModified: new Set(),
    errorPatterns: [],
    totalToolUses: 0,
    totalLines: 0,
    parseErrors: 0
  };

  let content;
  try {
    content = fs.readFileSync(transcriptPath, 'utf8');
  } catch {
    return result;
  }

  const lines = content.split('\n').filter(l => l.trim());
  result.totalLines = lines.length;

  for (const line of lines) {
    let entry;
    try {
      entry = JSON.parse(line);
    } catch {
      result.parseErrors++;
      continue;
    }

    // Extract user messages
    if (entry.type === 'user' && entry.message) {
      const text = typeof entry.message === 'string'
        ? entry.message
        : (entry.message.content || '');
      if (text) result.userMessages.push(text.slice(-200));
    }

    // Count tool uses
    if (entry.type === 'tool_use') {
      const name = entry.name || entry.tool || 'unknown';
      result.toolCounts[name] = (result.toolCounts[name] || 0) + 1;
      result.totalToolUses++;

      // Track file modifications
      if ((name === 'Edit' || name === 'Write') && entry.input) {
        const fp = entry.input.file_path || entry.input.filePath;
        if (fp) result.filesModified.add(fp);
      }
    }

    // Also check assistant messages for tool_use blocks
    if (entry.type === 'assistant' && Array.isArray(entry.content)) {
      for (const block of entry.content) {
        if (block.type === 'tool_use') {
          const name = block.name || 'unknown';
          result.toolCounts[name] = (result.toolCounts[name] || 0) + 1;
          result.totalToolUses++;
          if ((name === 'Edit' || name === 'Write') && block.input) {
            const fp = block.input.file_path || block.input.filePath;
            if (fp) result.filesModified.add(fp);
          }
        }
      }
    }

    // Detect errors in Bash output
    if (entry.type === 'tool_result' && entry.content) {
      const text = typeof entry.content === 'string'
        ? entry.content
        : JSON.stringify(entry.content);
      if (/\berror\b/i.test(text) || /\bfailed\b/i.test(text)) {
        result.errorPatterns.push({
          command: entry.tool || 'unknown',
          snippet: text.slice(0, 200)
        });
      }
    }
  }

  return result;
}

module.exports = { parseTranscript };
