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
];
const textExtensions = new Set(['.json', '.md', '.mjs', '.yml', '.yaml']);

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

console.log(`Updated ${touched} files from ${previousVersion} to ${nextVersion}.`);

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

function isHistoricalDocumentation() {
  return false;
}
