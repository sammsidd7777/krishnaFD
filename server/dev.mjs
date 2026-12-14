import { once } from 'node:events';
import { createServer as createViteServer } from 'vite';
import { createAssistantServer } from './index.js';

const apiPort = Number(process.env.ASSISTANT_API_PORT) || 8787;
const apiServer = createAssistantServer({ serveStatic: false });
let vite;
let shuttingDown = false;

async function stop(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  await Promise.allSettled([
    vite?.close(),
    apiServer.listening
      ? new Promise((resolve) => {
          apiServer.closeAllConnections?.();
          apiServer.close(() => resolve());
        })
      : Promise.resolve(),
  ]);
  process.exit(exitCode);
}

process.on('SIGINT', () => void stop(130));
process.on('SIGTERM', () => void stop(143));

try {
  apiServer.listen(apiPort, '127.0.0.1');
  await once(apiServer, 'listening');
  console.log(`Krishna Enterprises API listening on http://127.0.0.1:${apiPort}`);

  vite = await createViteServer();
  await vite.listen();
  vite.printUrls();
} catch (error) {
  console.error('Failed to start development servers:', error instanceof Error ? error.message : error);
  await stop(1);
}
