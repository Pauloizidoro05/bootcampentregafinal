import fs from 'node:fs';
import path from 'node:path';
import archiver from 'archiver';

const dist = 'dist';
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist);

// Copy manifest if exists, else try manifest.json in root
const filesToCopy = [];
if (fs.existsSync('manifest.json')) filesToCopy.push('manifest.json');
['src','icons'].forEach(p=>{
  if (fs.existsSync(p)) fs.cpSync(p, path.join(dist, p), { recursive: true });
});

// copy other helpful files (popup, options) if present
for (const f of ['popup.html','options.html']) {
  if (fs.existsSync(f)) fs.copyFileSync(f, path.join(dist, f));
}

// copy any static files in root that are likely needed
for (const f of ['background.js','service_worker.js']) {
  if (fs.existsSync(f)) fs.copyFileSync(f, path.join(dist, f));
}

// generate ZIP
const output = fs.createWriteStream(path.join(dist, 'extension.zip'));
const archive = archiver('zip', { zlib: { level: 9 } });
// include all files from dist folder (recursive)
archive.directory(dist, false);
archive.pipe(output);
await archive.finalize();
console.log('Build gerado em dist/ e dist/extension.zip');
