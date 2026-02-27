const { getTempDir, getSessionIdShort, readFile, writeFile, log } = require('./lib/utils');
const path = require('path');

function main() {
  const sessionId = getSessionIdShort();
  const counterFile = path.join(getTempDir(), `paios-tool-count-${sessionId}`);

  // Read and increment counter
  let count = 0;
  const existing = readFile(counterFile);
  if (existing) {
    count = parseInt(existing, 10) || 0;
  }
  count++;
  writeFile(counterFile, String(count));

  // Check threshold
  const threshold = Math.min(Math.max(parseInt(process.env.COMPACT_THRESHOLD || '50', 10), 1), 10000);

  if (count === threshold) {
    log(`You've made ${count} Edit/Write calls this session. Consider running /compact at a natural stopping point.`);
  } else if (count > threshold && (count - threshold) % 25 === 0) {
    log(`Reminder: ${count} Edit/Write calls this session. A /compact would help maintain context quality.`);
  }
}

main();
