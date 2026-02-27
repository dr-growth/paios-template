const { getSessionsDir, getPaiosRoot, findFiles, log, output, ensureDir, readFile, getDateString, detectProjectArea } = require('./lib/utils');
const path = require('path');
const fs = require('fs');

function main() {
  const sessionsDir = getSessionsDir();
  const paiosRoot = getPaiosRoot();
  const area = detectProjectArea();

  ensureDir(sessionsDir);

  // Find recent session files
  const recentSessions = findFiles(sessionsDir, /session\.tmp$/, { maxAge: 7 });

  let context = '';

  if (recentSessions.length > 0) {
    // Sort by modification time, newest first
    recentSessions.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
    const lastSession = readFile(recentSessions[0]);
    if (lastSession) {
      context += `Previous session context:\n${lastSession.slice(0, 2000)}\n\n`;
    }
  }

  // Count system resources
  const counts = { rules: 0, commands: 0, skills: 0 };
  try {
    const rulesDir = path.join(paiosRoot, 'rules');
    if (fs.existsSync(rulesDir)) {
      counts.rules = findFiles(rulesDir, /\.md$/).filter(f => !f.endsWith('README.md')).length;
    }
    const cmdsDir = path.join(paiosRoot, 'commands');
    if (fs.existsSync(cmdsDir)) {
      counts.commands = findFiles(cmdsDir, /\.md$/, { recursive: false }).filter(f => !f.endsWith('README.md')).length;
    }
    const skillsDir = path.join(paiosRoot, 'skills');
    if (fs.existsSync(skillsDir)) {
      counts.skills = findFiles(skillsDir, /SKILL\.md$/).length;
    }
  } catch {}

  context += `PAIOS: ${counts.rules} rules, ${counts.commands} commands, ${counts.skills} skills\n`;
  context += `Area: ${area}\n`;

  if (area === 'work') {
    context += 'Context: Work mode. Focus on deliverables and pipeline impact.\n';
  } else if (area === 'personal') {
    context += 'Context: Personal mode. Align with identity and growth goals.\n';
  }

  if (context.trim()) {
    output(context.trim());
  }
}

main();
