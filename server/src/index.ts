import http from 'node:http';
import { Server } from 'socket.io';
import { createApp } from './app';
import { env } from './config/env';
import { closeDatabasePool } from './db';
import {
  registerSocketHandlers,
  type ClientToServerEvents,
  type InterServerEvents,
  type ServerToClientEvents,
  type SocketData,
} from './sockets';

const app = createApp();
const httpServer = http.createServer(app);

const io = new Server<
  ClientToServerEvents,
  ServerToClientEvents,
  InterServerEvents,
  SocketData
>(httpServer, {
  cors: {
    origin: env.clientUrl,
    credentials: true,
  },
});

registerSocketHandlers(io);

httpServer.listen(env.port, () => {
  console.info(
    `[NexTourney Server] Listening on http://localhost:${env.port} (${env.nodeEnv})`,
  );
});

async function shutdown(signal: string): Promise<void> {
  console.info(`[NexTourney Server] Received ${signal}. Shutting down gracefully...`);
  io.close();
  httpServer.close(async () => {
    await closeDatabasePool();
    process.exit(0);
  });
}

process.on('SIGINT', () => {
  void shutdown('SIGINT');
});

process.on('SIGTERM', () => {
  void shutdown('SIGTERM');
});
