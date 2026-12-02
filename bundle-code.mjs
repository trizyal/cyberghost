import fs from 'node:fs/promises';
import path from 'node:path';

const TARGET_DIRS = ['pages', 'styles', 'layouts', 'components'];
const OUTPUT_FILE = 'all_source.txt';
const IGNORED_NAMES = new Set(['.DS_Store', 'Thumbs.db']);

async function collectFiles(dirPath) {
  let entries;
  try {
    entries = await fs.readdir(dirPath, { withFileTypes: true });
  } catch (err) {
    if (err.code === 'ENOENT') {
      console.warn(`Skipping missing directory: ${dirPath}`);
      return [];
    }
    throw err;
  }

  // Sort deterministically by name
  entries.sort((a, b) => a.name.localeCompare(b.name));

  const files = [];
  for (const entry of entries) {
    if (IGNORED_NAMES.has(entry.name)) continue;

    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectFiles(fullPath)));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }
  return files;
}

function looksBinary(buffer) {
  // Check first 8KB for null bytes
  const sampleLength = Math.min(buffer.length, 8192);
  for (let i = 0; i < sampleLength; i++) {
    if (buffer[i] === 0) return true;
  }
  return false;
}

async function bundleTextFiles() {
  const chunks = [];
  let totalFiles = 0;

  for (const dir of TARGET_DIRS) {
    const files = await collectFiles(dir);
    for (const filePath of files) {
      const buffer = await fs.readFile(filePath);
      if (looksBinary(buffer)) {
        console.warn(`Skipping binary file: ${filePath}`);
        continue;
      }

      const content = buffer.toString('utf8');
      chunks.push(
        `========================================\n` +
        `FILE: ${filePath.split(path.sep).join('/')}\n` +
        `========================================\n\n` +
        content.replace(/\r\n/g, '\n') +
        `\n\n`
      );
      totalFiles++;
    }
  }

  await fs.writeFile(OUTPUT_FILE, chunks.join(''), 'utf8');
  console.log(`Wrote ${totalFiles} file(s) to ${OUTPUT_FILE}`);
}

bundleTextFiles().catch((err) => {
  console.error('Failed to bundle files:', err);
  process.exitCode = 1;
});