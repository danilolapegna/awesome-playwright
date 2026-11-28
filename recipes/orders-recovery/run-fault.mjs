import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('./node_modules/@playwright/test/cli.js', import.meta.url));
const result = spawnSync(process.execPath, [cli, 'test', '--grep', 'recovers after an unavailable response'], {
  env: { ...process.env, ORDERS_FIXTURE_FAULT: '1' },
  stdio: 'inherit',
});

if (result.error) console.error(result.error.message);
process.exitCode = result.status ?? 1;
