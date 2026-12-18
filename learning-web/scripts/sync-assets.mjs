import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const webRoot = path.resolve(__dirname, '..');
const courseRoot = path.resolve(webRoot, '..');
const downloadsDir = path.join(webRoot, 'public', 'downloads');
const manifestPath = path.join(webRoot, 'src', 'data', 'assets-manifest.json');

const ALLOWED_EXTENSIONS = new Set([
  '.pdf',
  '.xlsx',
  '.csv',
  '.pbix',
  '.docx',
  '.json',
  '.txt',
  '.png',
  '.jpg',
  '.jpeg',
]);

const WEEK_DIRS = [
  '01',
  '02',
  '03',
  '04',
  '05',
  '07',
  '08',
  '09',
  '10',
  '11',
  '13',
  '14',
  '15',
  '16',
];

function walkDir(dir, baseDir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkDir(fullPath, baseDir));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (!ALLOWED_EXTENSIONS.has(ext)) continue;
      const relPath = path.relative(baseDir, fullPath).split(path.sep).join('/');
      const stat = fs.statSync(fullPath);
      results.push({
        fullPath,
        relPath,
        name: entry.name,
        ext: ext.slice(1).toUpperCase(),
        sizeBytes: stat.size,
      });
    }
  }
  return results;
}

fs.mkdirSync(downloadsDir, { recursive: true });
fs.mkdirSync(path.dirname(manifestPath), { recursive: true });

const manifest = {};
let totalFiles = 0;

for (const week of WEEK_DIRS) {
  const srcWeekDir = path.join(courseRoot, week);
  if (!fs.existsSync(srcWeekDir)) continue;

  const files = walkDir(srcWeekDir, srcWeekDir).sort((a, b) =>
    a.relPath.localeCompare(b.relPath),
  );
  manifest[week] = [];

  for (const file of files) {
    const destPath = path.join(downloadsDir, week, file.relPath);
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.copyFileSync(file.fullPath, destPath);

    const encodedUrlPath = [
      'downloads',
      week,
      ...file.relPath.split('/').map((seg) => encodeURIComponent(seg)),
    ].join('/');

    manifest[week].push({
      id: `${week}-${file.relPath}`,
      week,
      name: file.name,
      relPath: file.relPath,
      ext: file.ext,
      sizeBytes: file.sizeBytes,
      url: `/${encodedUrlPath}`,
    });
    totalFiles += 1;
  }
}

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf-8');
console.log(`Synced ${totalFiles} course assets across ${WEEK_DIRS.length} weeks -> ${manifestPath}`);
