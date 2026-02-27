const fs = require('fs');
const path = require('path');
const os = require('os');

// Core paths
function getHomeDir() { return os.homedir(); }
function getClaudeDir() { return path.join(getHomeDir(), '.claude'); }
function getSessionsDir() { return path.join(getClaudeDir(), 'sessions'); }
function getPaiosRoot() { return process.env.PAIOS_ROOT || path.join(getHomeDir(), 'paios'); }
function getTempDir() { return os.tmpdir(); }

// Directory/file operations
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function readFile(filePath) {
  try { return fs.readFileSync(filePath, 'utf8'); } catch { return null; }
}

function writeFile(filePath, content) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, content, 'utf8');
}

function appendFile(filePath, content) {
  ensureDir(path.dirname(filePath));
  fs.appendFileSync(filePath, content, 'utf8');
}

function replaceInFile(filePath, search, replace) {
  const content = readFile(filePath);
  if (content) writeFile(filePath, content.replace(search, replace));
}

// Date/time
function getDateString() { return new Date().toISOString().split('T')[0]; }
function getTimeString() { return new Date().toTimeString().slice(0, 5); }
function getDateTimeString() { return `${getDateString()} ${new Date().toTimeString().slice(0, 8)}`; }

// Session
function getSessionIdShort(fallback = 'unknown') {
  const id = process.env.CLAUDE_SESSION_ID;
  return id ? id.slice(-8) : fallback;
}

function findFiles(dir, pattern, options = {}) {
  const { maxAge, recursive = true } = options;
  const results = [];
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory() && recursive) {
        results.push(...findFiles(fullPath, pattern, options));
      } else if (entry.isFile() && entry.name.match(pattern)) {
        if (maxAge) {
          const stat = fs.statSync(fullPath);
          const age = (Date.now() - stat.mtimeMs) / (1000 * 60 * 60 * 24);
          if (age <= maxAge) results.push(fullPath);
        } else {
          results.push(fullPath);
        }
      }
    }
  } catch {}
  return results;
}

// Output
function log(message) { process.stderr.write(`[PAIOS] ${message}\n`); }
function output(data) {
  if (typeof data === 'object') {
    process.stdout.write(JSON.stringify(data));
  } else {
    process.stdout.write(String(data));
  }
}

// Project detection
function detectProjectArea() {
  const cwd = process.cwd();
  const root = getPaiosRoot();
  if (cwd.includes(path.join(root, 'work'))) return 'work';
  if (cwd.includes(path.join(root, 'personal'))) return 'personal';
  if (cwd.startsWith(root)) return 'paios';
  return 'unknown';
}

module.exports = {
  getHomeDir, getClaudeDir, getSessionsDir, getPaiosRoot, getTempDir,
  ensureDir, readFile, writeFile, appendFile, replaceInFile,
  getDateString, getTimeString, getDateTimeString,
  getSessionIdShort, findFiles,
  log, output, detectProjectArea
};
