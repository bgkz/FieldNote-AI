// Windows bind mounts may not forward file events to Metro. Copy changed
// sources into the container so Metro receives native filesystem events.
const fs = require('node:fs/promises');
const path = require('node:path');
const { spawn } = require('node:child_process');

const source = '/workspace';
const target = '/app';
const ignored = new Set([
  'node_modules', '.expo', '.git', '.git-leftover', '.claude', '.vscode',
]);
let previous = new Map();
let stopping = false;

async function sync() {
  const current = new Map();

  async function visit(relative = '') {
    for (const entry of await fs.readdir(path.join(source, relative), { withFileTypes: true })) {
      if (ignored.has(entry.name)) continue;
      const name = path.join(relative, entry.name);
      if (entry.isDirectory()) {
        await visit(name);
      } else if (entry.isFile()) {
        const from = path.join(source, name);
        const stat = await fs.stat(from);
        const signature = `${stat.mtimeMs}:${stat.size}`;
        current.set(name, signature);
        if (previous.get(name) !== signature) {
          const to = path.join(target, name);
          await fs.mkdir(path.dirname(to), { recursive: true });
          await fs.copyFile(from, to);
          if (previous.size) console.log(`[source sync] ${name}`);
        }
      }
    }
  }

  await visit();
  for (const name of previous.keys()) {
    if (!current.has(name)) {
      await fs.rm(path.join(target, name), { force: true });
      console.log(`[source sync] removed ${name}`);
    }
  }
  previous = current;
}

async function main() {
  await sync();
  const child = spawn('npx', ['expo', 'start', '--lan', '--port', '8081'], {
    cwd: target,
    stdio: 'inherit',
  });
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.on(signal, () => {
      stopping = true;
      child.kill(signal);
    });
  }
  child.on('error', (error) => {
    console.error(error);
    process.exit(1);
  });
  child.on('exit', (code) => process.exit(code ?? 0));

  while (!stopping) {
    await new Promise((resolve) => setTimeout(resolve, 750));
    if (stopping) break;
    try {
      await sync();
    } catch (error) {
      // An editor may briefly remove a file while saving it; retry next pass.
      console.error('[source sync]', error.message);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
