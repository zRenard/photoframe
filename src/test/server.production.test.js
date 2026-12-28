/**
 * @jest-environment node
 */
const { spawn } = require('child_process');
const net = require('net');
const path = require('path');

const root = path.resolve(__dirname, '../..');

const getFreePort = () => new Promise((resolve, reject) => {
  const probe = net.createServer();
  probe.once('error', reject);
  probe.listen(0, () => {
    const { port } = probe.address();
    probe.close(() => resolve(port));
  });
});

// The SPA fallback route only exists in production, so an invalid route
// pattern crashes the server there while development keeps working.
test('server.js starts with NODE_ENV=production and answers requests', async () => {
  const port = await getFreePort();
  const server = spawn(process.execPath, ['server.js'], {
    cwd: root,
    env: { ...process.env, NODE_ENV: 'production', PHOTOFRAME_PORT: String(port) },
  });
  let output = '';
  server.stdout.on('data', chunk => { output += chunk; });
  server.stderr.on('data', chunk => { output += chunk; });
  const exited = new Promise(resolve => server.once('exit', resolve));

  try {
    await new Promise((resolve, reject) => {
      server.once('error', reject);
      server.once('exit', code => reject(new Error(`Server exited (${code}):\n${output}`)));
      server.stdout.on('data', () => {
        if (output.includes('server running')) resolve();
      });
    });

    const response = await fetch(`http://localhost:${port}/api/test`);
    expect(response.status).toBe(200);
    expect((await response.json()).status).toBe('ok');
  } finally {
    server.kill();
    if (server.exitCode === null && server.signalCode === null) await exited;
  }
}, 20000);
