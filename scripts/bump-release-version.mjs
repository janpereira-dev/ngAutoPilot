import fs from 'node:fs';
import path from 'node:path';

const [, , nextVersion] = process.argv;

if (!nextVersion || !/^\d+\.\d+\.\d+$/.test(nextVersion)) {
  console.error('Usage: node scripts/bump-release-version.mjs <x.y.z>');
  process.exit(1);
}

const previousVersion = JSON.parse(fs.readFileSync('package.json', 'utf8')).version;
const roots = [
  '.agents',
  '.claude-plugin',
  'agent-plugins',
  '.github',
  'docs',
  'mcp',
  'plugins',
  'packs',
  'schemas',
  'scripts',
  'skills',
];
const rootFiles = [
  'agent-plugins.config.json',
  'catalog.json',
  'package-lock.json',
  'npm-shrinkwrap.json',
  'package.json',
  'README.md',
  'README.es.md',
  'skill-lab/python/pyproject.toml',
  'skill-lab/python/ngautopilot_skillopt/__init__.py',
  'openai/plugin.json',
];
const textExtensions = new Set(['.json', '.md', '.mjs', '.yml', '.yaml']);
const previousPacket = path.join('openai', 'submission', previousVersion);
const nextPacket = path.join('openai', 'submission', nextVersion);

if (!fs.existsSync(path.join('openai', 'plugin.json')) || !fs.existsSync(previousPacket)) {
  console.error(`OpenAI package is stale: expected manifest and submission/${previousVersion}/.`);
  process.exit(1);
}

if (fs.existsSync(nextPacket)) {
  console.error(`Refusing to overwrite existing OpenAI submission packet ${nextPacket}.`);
  process.exit(1);
}

fs.mkdirSync(path.dirname(nextPacket), { recursive: true });
fs.cpSync(previousPacket, nextPacket, { recursive: true });

let touched = 0;

for (const file of rootFiles) {
  if (['package-lock.json', 'npm-shrinkwrap.json'].includes(file)) {
    updateRootLockfileVersion(file, nextVersion);
  } else {
    replaceInFile(file, previousVersion, nextVersion);
  }
}

for (const root of roots) {
  for (const file of findTextFiles(root)) {
    if (['package-lock.json', 'npm-shrinkwrap.json'].includes(path.basename(file))) updateRootLockfileVersion(file, nextVersion);
    else replaceInFile(file, previousVersion, nextVersion);
  }
}

for (const file of findTextFiles(nextPacket)) {
  replaceInFile(file, previousVersion, nextVersion);
}

validateOpenAiRelease(nextVersion);
console.log(`Updated ${touched} files from ${previousVersion} to ${nextVersion}.`);

function validateOpenAiRelease(version) {
  const manifest = JSON.parse(fs.readFileSync(path.join('openai', 'plugin.json'), 'utf8'));

  if (manifest.version !== version || !fs.existsSync(path.join('openai', 'submission', version))) {
    throw new Error(`OpenAI package is stale after version bump; manifest and submission/${version}/ must match package.json.`);
  }
}

function replaceInFile(file, from, to) {
  if (!fs.existsSync(file)) {
    return;
  }

  const content = fs.readFileSync(file, 'utf8');
  // Avoid rewriting version suffixes inside larger versions such as ^20.11.1.
  const pattern = new RegExp(`(?<![0-9.])${from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![0-9])`, 'g');
  const nextContent = content.replace(pattern, to);

  if (nextContent === content) {
    return;
  }

  fs.writeFileSync(file, nextContent, 'utf8');
  touched += 1;
}

function updateRootLockfileVersion(file, version) {
  if (!fs.existsSync(file)) {
    return;
  }

  const lockfile = JSON.parse(fs.readFileSync(file, 'utf8'));
  let changed = false;

  if (lockfile.version !== version) {
    lockfile.version = version;
    changed = true;
  }

  if (lockfile.packages?.[''] && lockfile.packages[''].version !== version) {
    lockfile.packages[''].version = version;
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(file, `${JSON.stringify(lockfile, null, 2)}\n`, 'utf8');
    touched += 1;
  }
}

function findTextFiles(root) {
  if (!fs.existsSync(root)) {
    return [];
  }

  const entries = fs.readdirSync(root, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(root, entry.name);

    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git' || isHistoricalDocumentation(fullPath)) {
      continue;
    }

    if (entry.isDirectory()) {
      files.push(...findTextFiles(fullPath));
      continue;
    }

    if (entry.isFile() && textExtensions.has(path.extname(entry.name))) {
      files.push(fullPath);
    }
  }

  return files;
}

function isHistoricalDocumentation(file) {
  const relative = file.split(path.sep).join('/');
  return relative === 'docs/superpowers' || relative.startsWith('docs/superpowers/') || relative === 'docs/specs' || relative.startsWith('docs/specs/') || relative.startsWith('docs/skill-content-review/') || relative === 'docs/rollout-evidence' || relative.startsWith('docs/rollout-evidence/') || /^docs\/security-release-audit(?:\.es)?\.md$/.test(relative);
}
