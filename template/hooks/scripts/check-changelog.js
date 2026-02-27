const { getPaiosRoot, log } = require('./lib/utils');

function main() {
  let input = '';
  try {
    const fd = require('fs').openSync('/dev/stdin', 'r');
    const buf = Buffer.alloc(65536);
    let bytesRead;
    while ((bytesRead = require('fs').readSync(fd, buf, 0, buf.length)) > 0) {
      input += buf.slice(0, bytesRead).toString();
      if (input.length > 1024 * 1024) break;
    }
    require('fs').closeSync(fd);
  } catch { return; }

  if (!input.trim()) return;

  let toolUses = [];
  try {
    const parsed = JSON.parse(input);
    // Extract tool_use blocks from various formats
    if (Array.isArray(parsed.input?.content)) {
      toolUses = parsed.input.content.filter(b => b.type === 'tool_use');
    } else if (Array.isArray(parsed.input?.tool_results)) {
      toolUses = parsed.input.tool_results.filter(b => b.type === 'tool_use');
    } else if (Array.isArray(parsed.input?.message?.content)) {
      toolUses = parsed.input.message.content.filter(b => b.type === 'tool_use');
    } else if (parsed.type === 'tool_use') {
      toolUses = [parsed];
    }
  } catch { return; }

  const paiosRoot = getPaiosRoot();
  const rootName = require('path').basename(paiosRoot);

  let paiosModified = false;
  let changelogUpdated = false;

  for (const tu of toolUses) {
    if (tu.name === 'Edit' || tu.name === 'Write') {
      const fp = tu.input?.file_path || tu.input?.filePath || '';
      if (fp.includes(rootName + '/') || fp.includes(rootName + '\\')) {
        paiosModified = true;
        if (fp.includes('changelog.md')) changelogUpdated = true;
      }
    }
  }

  if (paiosModified && !changelogUpdated) {
    log('PAIOS files were modified this session. Remember to update knowledge/changelog.md with what changed and why.');
  }
}

main();
